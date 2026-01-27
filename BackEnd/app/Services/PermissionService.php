<?php

namespace App\Services;

use App\Models\AppPermission;
use App\Exceptions\PermissionAlreadyExistsException;
use App\Exceptions\PermissionDuplicateException;
use App\Exceptions\PermissionNotFoundException;
use App\Exceptions\ProfileNotFoundException;
use App\Exceptions\ForbiddenException;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Str;

class PermissionService
{
    /**
     * Obtener listado paginado de permisos con filtros y búsqueda
     */
    public function getPermissions(array $filters, $user = null): LengthAwarePaginator
    {
        $minPerPage = 10;
        $maxPerPage = 50;

        $perPage = $filters['per_page'] ?? $minPerPage;

        if ($perPage < $minPerPage) {
            $perPage = $minPerPage;
        } elseif ($perPage > $maxPerPage) {
            $perPage = $maxPerPage;
        }

        $query = AppPermission::query();

        // Carga las relaciones principales
        $query->with('profile', 'app', 'role');

        // Filtrar por usuario si no es admin
        if ($user && !$user->hasRole('admin')) {
            if ($user->profile) {
                $query->where('id_profile', $user->profile->id);
            } else {
                // Si el usuario no tiene perfil, no mostrar nada
                $query->whereRaw('1 = 0');
            }
        }

        // Búsqueda por IDs
        if (isset($filters['search']) && !empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->where('id_profile', $search)
                    ->orWhere('id_app', $search)
                    ->orWhere('id_role', $search);
            });
        }

        // Includes dinámicos
        if (isset($filters['include'])) {
            $relationships = explode(',', $filters['include']);
            $query->with($relationships);
        }

        // Ordenación avanzada
        if (isset($filters['sort'])) {
            $sort = $filters['sort'];
            $direction = (substr($sort, 0, 1) === '-') ? 'desc' : 'asc';
            $column = ltrim($sort, '-');

            if (strpos($column, '.') !== false) {
                list($relation, $field) = explode('.', $column);

                $tableName = Str::snake(Str::plural($relation));

                $query->leftJoin($tableName, "app_permissions.id_{$relation}", "=", "{$tableName}.id")
                    ->orderBy("{$tableName}.{$field}", $direction);

                $query->select('app_permissions.*');
            } else {
                $query->orderBy($column, $direction);
            }
        } else {
            // Orden por defecto: id ascendente
            $query->orderBy('id', 'asc');
        }

        // Filtrado exacto
        if (isset($filters['filter']) && is_array($filters['filter'])) {
            foreach ($filters['filter'] as $key => $value) {
                $query->where($key, $value);
            }
        }

        return $query->paginate($perPage);
    }

    /**
     * Crear un nuevo permiso
     */
    public function createPermission(array $data, $user = null): AppPermission
    {
        // Si no es admin, no puede crear permisos
        if ($user && !$user->hasRole('admin')) {
            throw new ForbiddenException();
        }

        // Verificar si ya existe
        if (AppPermission::where($data)->exists()) {
            throw new PermissionAlreadyExistsException(
                $data['id_profile'],
                $data['id_app'],
                $data['id_role']
            );
        }

        return AppPermission::create($data)->load('profile', 'app', 'role');
    }

    /**
     * Obtener un permiso por ID
     */
    public function getPermissionById(int $id, $user = null): AppPermission
    {
        $permission = AppPermission::find($id);

        if (!$permission) {
            throw new PermissionNotFoundException($id);
        }

        // Si no es admin
        if ($user && !$user->hasRole('admin')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Usuario solo puede ver sus propios permisos
            if ($permission->id_profile !== $user->profile->id) {
                throw new ForbiddenException();
            }
        }

        return $permission->load('profile', 'app', 'role');
    }

    /**
     * Actualizar un permiso existente
     */
    public function updatePermission(int $id, array $data, $user = null): AppPermission
    {
        // Si no es admin, no puede actualizar permisos
        if ($user && !$user->hasRole('admin')) {
            throw new ForbiddenException();
        }

        $permission = AppPermission::find($id);

        if (!$permission) {
            throw new PermissionNotFoundException($id);
        }

        if (empty($data)) {
            return $permission->load('profile', 'app', 'role');
        }

        // Obtener la combinación propuesta
        $newProfileId = $data['id_profile'] ?? $permission->id_profile;
        $newAppId = $data['id_app'] ?? $permission->id_app;
        $newRoleId = $data['id_role'] ?? $permission->id_role;

        // Verificar si la combinación propuesta ya existe en OTRA entrada
        if (AppPermission::where('id_profile', $newProfileId)
            ->where('id_app', $newAppId)
            ->where('id_role', $newRoleId)
            ->where('id', '!=', $permission->id)
            ->exists()
        ) {
            throw new PermissionDuplicateException($newProfileId, $newAppId, $newRoleId);
        }

        $permission->update($data);
        return $permission->load('profile', 'app', 'role');
    }

    /**
     * Eliminar un permiso
     */
    public function deletePermission(int $id, $user = null): void
    {
        $permission = AppPermission::find($id);

        if (!$permission) {
            throw new PermissionNotFoundException($id);
        }

        // Si no es admin
        if ($user && !$user->hasRole('admin')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Usuario solo puede eliminar sus propios permisos
            if ($permission->id_profile !== $user->profile->id) {
                throw new ForbiddenException();
            }
        }

        $permission->delete();
    }
}
