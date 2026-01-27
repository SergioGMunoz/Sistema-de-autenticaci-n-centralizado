<?php

namespace App\Services;

use App\Exceptions\UserNotFoundException;
use App\Models\User;
use App\Utils\ValidationHelper;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserService
{
    public function index(Request $request)
    {
        // Valores por defecto validacion
        $minPerPage = 10;
        $maxPerPage = 50;

        // https://laravel.com/docs/11.x/eloquent
        $query = User::query();

        // Relaciones includes
        if ($request->filled('includes')) {
            $includes = explode(',', $request->query('includes'));
            $query->with($includes);
        }

        // FILTROS
        // Filtrar por email
        $email = $request->query('email');
        if ($email !== null) {
            $query->where('email', 'like', "%{$email}%");
        }

        // Filtrado genérico Query
        $search = $request->query('search');
        if ($search !== null) {
            $query->where('email', 'like', "%{$search}%");
        }

        // PAGINACIÓN
        $perPage = ValidationHelper::validateRange(
            (int)$request->query('perPage', $minPerPage),
            $minPerPage,
            $maxPerPage,
            $minPerPage
        );

        // Validar número de página (mínimo 1)
        $page = max(1, (int)$request->query('page', 1));

        // ORDEN, por defecto por id asc
        $sort = strtolower($request->query('sort', 'id'));
        $order = strtolower($request->query('order', 'asc'));

        // Validar
        if (!in_array($sort, ['id', 'email', 'created_at'])) {
            $sort = 'id';
        }

        // Validar orden
        if (!in_array($order, ['asc', 'desc'])) {
            $order = 'asc';
        }

        $query->orderBy($sort, $order);

        // Pagination
        $users = $query->paginate($perPage, ['*'], 'page', $page);

        // RETURN
        return $users;
    }

    public function store($data)
    {
        $user = User::create([
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);
        return $user;
    }

    public function getById($id): User
    {
        $user = User::find($id);
        if (!$user) {
            throw new UserNotFoundException($id);
        }
        return $user;
    }

    public function update($id, $data): User
    {
        $user = User::find($id);
        if (!$user) {
            throw new UserNotFoundException($id);
        }

        if (isset($data['email'])) {
            $user->email = $data['email'];
        }
        if (isset($data['password'])) {
            $user->password = Hash::make($data['password']);
            $user->password_changed_at = now();
        }

        $user->save();

        // Actualizar el nombre en el perfil si se proporciona
        if (isset($data['name']) && $user->profile) {
            $user->profile->name = $data['name'];
            $user->profile->save();
        }

        return $user;
    }

    public function destroyById($id): void
    {
        $user = User::find($id);
        if (!$user) {
            throw new UserNotFoundException($id);
        }
        $user->delete();
    }

    public function updateMyUser(User $user, array $validatedData): User
    {
        $updatedUser = $this->update($user->id, $validatedData);

        if ($user->profile) {
            $action = isset($validatedData['password']) ? 'Contraseña actualizada' : 'Usuario actualizado';
            LogService::createLog($action, $user->profile->id);
        }

        return $updatedUser;
    }
}
