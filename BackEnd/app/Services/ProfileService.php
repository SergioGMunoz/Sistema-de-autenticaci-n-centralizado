<?php

namespace App\Services;

use App\Models\Profile;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;

use App\Exceptions\ProfileNotFoundException;
use App\Exceptions\ForbiddenException;

/**
 * Clase de servicio para manejar la lógica de negocio de los Perfiles (Profiles).
 */
class ProfileService
{
    /**
     * Obtiene un perfil por su ID, lanzando una excepción si no existe.
     *
     * @param int $id ID del perfil a buscar.
     * @param User|null $user Usuario autenticado (para validar permisos).
     * @return Profile
     * @throws ProfileNotFoundException
     * @throws ForbiddenException
     */

    public function getProfileById(int $id, ?User $user = null): Profile

    {
        $profile = Profile::find($id);

        if (!$profile) {
            // Lanza tu excepción personalizada, pasando el ID para un mejor mensaje
            throw new ProfileNotFoundException(profileId: $id);
        }

        // Si no es admin ni teacher, validar que solo pueda ver su propio perfil
        if ($user && !$user->hasRole('admin') && !$user->hasRole('teacher')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Solo puede ver su propio perfil
            if ($user->profile->id !== $id) {
                throw new ForbiddenException('No tienes permiso para ver este perfil');
            }
        }

        return $profile;
    }

    // ... (getProfiles y createProfile se mantienen sin cambios)

    /**
     * Obtiene una lista paginada de perfiles, aplicando filtros, ordenación e includes.
     */
    public function getProfiles(Request $request): LengthAwarePaginator
    {
        $minPerPage = 10;
        $maxPerPage = 50;
        $query = Profile::query();

        // Filtrar por usuario si no es admin ni teacher
        $user = $request->user();
        if ($user && !$user->hasRole('admin') && !$user->hasRole('teacher')) {
            if ($user->profile) {
                $query->where('id', $user->profile->id);
            } else {
                // Si no tiene perfil, no puede ver profiles
                $query->whereRaw('1 = 0');
            }
        }

        // Cargar relaciones indicadas en 'includes'
        if ($request->filled('includes')) {
            $includes = explode(',', $request->query('includes'));
            $query->with($includes);
        }

        // Filtrado por user_id
        if ($request->filled('user_id')) {
            $query->where('user_id', $request->query('user_id'));
        }

        // Lógica de filtrado por nombre/search
        if ($request->filled('name')) {
            $query->where('name', 'like', '%' . $request->query('name') . '%');
        } elseif ($request->filled('search')) {
            $search = $request->query('search');
            $query->where('name', 'like', '%' . $search . '%');
        }

        // Ordenación segura
        $sort = $request->query('sort', 'id');
        $order = $request->query('order', 'asc');
        if (in_array($sort, ['id', 'name'])) {
            $query->orderBy($sort, $order === 'desc' ? 'desc' : 'asc');
        }

        // Paginación
        $perPage = max($minPerPage, min((int)$request->query('perPage', $minPerPage), $maxPerPage));
        $page = max(1, (int)$request->query('page', 1));

        return $query->paginate($perPage, ['*'], 'page', $page);
    }

    /**
     * Crea un nuevo perfil.
     *
     * @param array $validatedData Datos validados (name, email).
     * @return Profile
     */
    public function createProfile(array $validatedData): Profile
    {
        return Profile::create($validatedData);
    }

    /**
     * Actualiza un perfil existente.
     *
     * @param int $id ID del perfil a actualizar.
     * @param array $validatedData Datos validados para actualizar.
     * @param User|null $user Usuario autenticado (para validar permisos).
     * @return Profile
     */
    public function updateProfile(int $id, array $validatedData, ?User $user = null): Profile
    {
        // Usa el método para obtener el perfil o lanzar la excepción 404 JSON
        $profile = $this->getProfileById($id, $user);

        $profile->update($validatedData);
        return $profile;
    }

    /**
     * Elimina un perfil.
     *
     * @param int $id ID del perfil a eliminar.
     * @param User|null $user Usuario autenticado (para validar permisos).
     * @return void
     * @throws ProfileNotFoundException
     */
    public function deleteProfile(int $id, ?User $user = null): void
    {
        // Usa el método para obtener el perfil o lanzar la excepción
        $profile = $this->getProfileById($id, $user);

        $profile->delete();
    }

    // Alternativa con nombre más explícito
    public function destroyById(int $id, ?User $user = null): void
    {
        $profile = $this->getProfileById($id, $user); // Usa el método para obtener el perfil o lanzar la excepción
        $profile->delete();
    }

    /**
     * Obtiene el perfil del usuario autenticado.
     *
     * @param User $user Usuario autenticado.
     * @return Profile
     * @throws ProfileNotFoundException
     */
    public function myProfile(User $user): Profile
    {
        if (!$user->profile) {
            throw new ProfileNotFoundException();
        }
        return $user->profile;
    }

    /**
     * Actualiza el perfil del usuario autenticado.
     *
     * @param User $user Usuario autenticado.
     * @param array $validatedData Datos validados para actualizar.
     * @return Profile
     * @throws ProfileNotFoundException
     */
    public function updateMyProfile(User $user, array $validatedData): Profile
    {
        if (!$user->profile) {
            throw new ProfileNotFoundException();
        }
        
        $user->profile->update($validatedData);
        return $user->profile;
    }
}
