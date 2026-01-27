<?php

namespace App\Services;

use App\Models\AppRole;
use App\Models\User;
use App\Exceptions\RoleInUseException;
use App\Exceptions\RoleNotFoundException;
use App\Exceptions\ForbiddenException;
use App\Exceptions\ProfileNotFoundException;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Request;

class RoleService
{
    /**
     * Obtener listado paginado de roles con filtros
     */
    public function getRoles(array $filters, ?User $user = null): LengthAwarePaginator
    {
        $minPerPage = 10;
        $maxPerPage = 50;

        $perPage = $filters['per_page'] ?? $minPerPage;

        if ($perPage < $minPerPage) {
            $perPage = $minPerPage;
        } elseif ($perPage > $maxPerPage) {
            $perPage = $maxPerPage;
        }

        $query = AppRole::query();

        // Si no es admin, filtrar roles por permisos del usuario
        if ($user && !$user->hasRole('admin')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Usuario solo puede ver roles asociados a sus permisos
            $query->whereHas('permissions', function ($q) use ($user) {
                $q->where('id_profile', $user->profile->id);
            });
        }

        // Lógica de FILTROS
        if (isset($filters['name']) && !empty($filters['name'])) {
            $query->where('name', 'like', "%{$filters['name']}%");
        }

        if (isset($filters['description']) && !empty($filters['description'])) {
            $query->where('description', 'like', "%{$filters['description']}%");
        }

        if (isset($filters['search']) && !empty($filters['search'])) {
            $query->where(function ($q) use ($filters) {
                $q->where('name', 'like', "%{$filters['search']}%")
                    ->orWhere('description', 'like', "%{$filters['search']}%");
            });
        }

        // Carga de Relaciones
        if (isset($filters['include'])) {
            $relaciones = explode(',', $filters['include']);
            $query->with($relaciones);
        }

        // Ordenación
        if (isset($filters['sort']) && !empty($filters['sort'])) {
            $sort = $filters['sort'];
            $direction = (substr($sort, 0, 1) === '-') ? 'desc' : 'asc';
            $column = ltrim($sort, '-');
            $query->orderBy($column, $direction);
        } else {
            // Orden por defecto: id ascendente
            $query->orderBy('id', 'asc');
        }

        $query->withCount('permissions');

        // Filtrado Exacto
        if (isset($filters['filter']) && is_array($filters['filter'])) {
            foreach ($filters['filter'] as $key => $value) {
                $query->where($key, $value);
            }
        }

        return $query->paginate($perPage);
    }

    /**
     * Crear un nuevo rol
     */
    public function createRole(array $data): AppRole
    {
        return AppRole::create($data);
    }

    /**
     * Obtener un rol por ID
     */
    public function getRoleById(int $id, ?User $user = null): AppRole
    {
        $role = AppRole::find($id);

        if (!$role) {
            throw new RoleNotFoundException($id);
        }

        // Si no es admin, validar permisos
        if ($user && !$user->hasRole('admin')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Usuario tiene permisos sobre el rol user->profile->permission->role
            $hasPermission = AppRole::where('id', $id)
                ->whereHas('permissions', function ($query) use ($user) {
                    $query->where('id_profile', $user->profile->id);
                })
                ->exists();

            if (!$hasPermission) {
                throw new ForbiddenException('No tienes permiso para acceder a este rol');
            }
        }

        return $role->load('permissions');
    }

    /**
     * Actualizar un rol existente
     */
    public function updateRole(int $id, array $data, ?User $user = null): AppRole
    {
        // Usar getRoleById para validar permisos automáticamente
        $role = $this->getRoleById($id, $user);

        if (empty($data)) {
            return $role;
        }

        $role->update($data);
        return $role;
    }

    /**
     * Eliminar un rol
     */
    public function deleteRole(int $id, ?User $user = null): void
    {
        // Usar getRoleById para validar permisos automáticamente
        $role = $this->getRoleById($id, $user);

        // Verificar si el rol tiene permisos asociados
        $permissionsCount = $role->permissions()->count();

        if ($permissionsCount > 0) {
            throw new RoleInUseException($role->id, $permissionsCount);
        }

        $role->delete();
    }
}
