<?php

namespace App\Services;

use App\Exceptions\ClientSecretNotFoundException;
use App\Exceptions\InvalidCredentialsException;
use App\Exceptions\InvalidTokenException;
use App\Models\App;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AuthService
{
    public function register($data)
    {
        // Create USER
        $user = User::create([
            'email' => $data['email'],
            'password' => $data['password'],
            'password_changed_at' => now(),
        ]);

        // Role student by default
        $user->assignRole('student');

        // Create PROFILE associated with user
        $user->profile()->create([
            'name' => $data['name'],
        ]);

        // Load profile
        $user->load('profile');

        LogService::createLog('Usuario registrado', $user->profile->id);

        $token = $user->createToken('api-token-v1')->plainTextToken;

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    public function login($data)
    {
        $user = User::where('email', $data['email'])->first();
        if (! $user || ! Hash::check(
            $data['password'],
            $user->password
        )) {
            throw new InvalidCredentialsException();
        }
        // Crear el token del usuario
        $token = $user->createToken('api-token-v1')->plainTextToken;

        if ($user->profile) {
            LogService::createLog('Inicio de sesión', $user->profile->id);
        }

        return [
            'user' => $user,
            'token' => $token,
        ];
    }

    public function logout($user)
    {
        if ($user->profile) {
            LogService::createLog('Cierre de sesión', $user->profile->id);
        }

        $user->tokens()->delete();
        return [
            'message' => 'Todos los tokens han sido revocados',
        ];
    }

    public function check($user, $clientSecret)
    {
        if (!$user) {
            throw new InvalidTokenException();
        }

        $app = App::where('client_secret', $clientSecret)->first();
        if (!$app) {
            throw new ClientSecretNotFoundException();
        }
        return true;
    }
}
