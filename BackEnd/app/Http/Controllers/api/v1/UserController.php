<?php

namespace App\Http\Controllers\api\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Http\Resources\UserResource;
use App\Http\Resources\UserCollection;
use App\Services\UserService;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    public function index(Request $request, UserService $service)
    {
        $users = $service->index($request);
        $result = new UserCollection($users);
        return response()->json($result, 200);
    }

    public function store(StoreUserRequest $request, UserService $service)
    {
        $data = $request->validated();
        $user = $service->store($data);
        return response()->json(new UserResource($user), 201);
    }

    public function show(int $id, UserService $service)
    {
        $user = $service->getById($id);
        return response()->json(new UserResource($user), 200);
    }

    public function update(int $id, UpdateUserRequest $request, UserService $service)
    {
        // Validación adicional: verificar que la nueva contraseña sea diferente
        if ($request->has('password')) {
            $user = User::find($id);
            if ($user && Hash::check($request->input('password'), $user->password)) {
                return response()->json([
                    'message' => 'Validation failed',
                    'errors' => [
                        'password' => ['La nueva contraseña debe ser diferente de la contraseña actual.']
                    ]
                ], 422);
            }
        }

        $data = $request->validated();
        $user = $service->update($id, $data);
        return response()->json(new UserResource($user), 200);
    }

    public function destroy(int $id, UserService $service)
    {
        $service->destroyById($id);
        return response()->json(null, 200);
    }

    public function getCurrentUser(Request $request)
    {
        $user = $request->user();
        $profile = $user->profile;

        return response()->json([
            'name' => $profile ? $profile->name : $user->email,
            'username' => $user->email,
            'email' => $user->email
        ], 200);
    }

    public function sessions(Request $request)
    {
        $user = $request->user();

        $sessions = DB::table('sessions')
            ->where('user_id', $user->id)
            ->orderBy('last_activity', 'desc')
            ->get();

        // Retornar en formato similar al de apps (con data array)
        return response()->json([
            'data' => $sessions,
            'meta' => [
                'total' => $sessions->count(),
                'per_page' => $sessions->count(),
                'current_page' => 1,
                'last_page' => 1
            ]
        ], 200);
    }

    public function destroySession(Request $request, $sessionId)
    {
        $user = $request->user();

        // Verificar que la sesión pertenece al usuario autenticado
        $session = DB::table('sessions')
            ->where('id', $sessionId)
            ->where('user_id', $user->id)
            ->first();

        if (!$session) {
            return response()->json(['message' => 'Session not found'], 404);
        }

        // Eliminar la sesión (con doble verificación de user_id)
        DB::table('sessions')
            ->where('id', $sessionId)
            ->where('user_id', $user->id)
            ->delete();

        return response()->json(['message' => 'Session deleted'], 200);
    }

    public function updateMyUser(UpdateUserRequest $request, UserService $service)
    {
        $user = $service->updateMyUser($request->user(), $request->validated());
        return response()->json(new UserResource($user), 200);
    }
}
