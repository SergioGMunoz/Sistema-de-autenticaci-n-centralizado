<?php

namespace App\Services;

use App\Exceptions\LogNotFoundException;
use App\Exceptions\ProfileNotAssignedException;
use App\Exceptions\ProfileNotFoundException;
use App\Exceptions\ForbiddenException;
use App\Models\Log;
use App\Models\User;
use Illuminate\Http\Request;
use App\Utils\ValidationHelper;

class LogService
{
    // Index
    public function index(Request $request, $user = null)
    {
        // Valores por defecto validacion
        $minPerPage = 10;
        $maxPerPage = 50;

        $query = Log::query();

        // Filtrar por usuario si no es admin
        if ($user && !$user->hasRole('admin')) {
            if ($user->profile) {
                $query->where('id_profile', $user->profile->id);
            } else {
                // Si el usuario no tiene perfil, no mostrar nada
                $query->whereRaw('1 = 0');
            }
        }

        // FILTROS
        // Filtrar por acción (O futuros campos especificos)
        $action = $request->query('action');
        if ($action !== null) {
            $query->where('action', 'like', "%{$action}%");
        } else {
            // Filtrado generico Query
            $search = $request->query('search');
            if ($search !== null) {
                $query->where('action', 'like', "%{$search}%");
            }
        }

        // Filtrar por id_profile
        $idProfile = $request->query('id_profile');
        if ($idProfile !== null) {
            $query->where('id_profile', $idProfile);
        }

        // Filtrar por fecha
        // Desde
        $dateFrom = $request->query('date_from');
        if ($dateFrom !== null && ValidationHelper::isValidDate($dateFrom)) {
            $query->where('date', '>=', $dateFrom);
        }
        // Hasta
        $dateTo = $request->query('date_to');
        if ($dateTo !== null && ValidationHelper::isValidDate($dateTo)) {
            $query->where('date', '<=', $dateTo);
        }

        // RELACIONES con Include
        $include = $request->query('include');
        // Solo se puede relacionar con perfil de momento
        if ($include !== null && strcmp($include, 'profile') == 0) {
            $query->with($include);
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

        // Validar columnas
        if (!in_array($sort, ['id', 'action', 'id_profile', 'date'])) {
            $sort = 'id';
        }

        // Validar orden
        if (!in_array($order, ['asc', 'desc'])) {
            $order = 'desc';
        }

        $query->orderBy($sort, $order);

        // RETURN QUERY
        return $query->paginate($perPage, ['*'], 'page', $page);
    }

    // Show
    public function getById($id, $user = null): Log
    {
        $log = Log::find($id);
        if (!$log) {
            throw new LogNotFoundException($id);
        }

        // Si no es admin
        if ($user && !$user->hasRole('admin')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Usuario solo puede ver sus propios logs
            if ($log->id_profile !== $user->profile->id) {
                throw new ForbiddenException();
            }
        }

        return $log;
    }

    // Store
    public function store(array $data, $user = null): Log
    {
        // Si no es admin, no puede crear logs
        if ($user && !$user->hasRole('admin')) {
            throw new ForbiddenException();
        }

        return Log::create($data);
    }

    // Update
    public function updateById($data, $id, $user = null): Log
    {
        // Si no es admin, no puede actualizar logs
        if ($user && !$user->hasRole('admin')) {
            throw new ForbiddenException();
        }

        $log = Log::find($id);
        if (!$log) {
            throw new LogNotFoundException($id);
        }

        $log->update($data);
        return $log;
    }

    // Destroy
    public function destroyById($id, $user = null): void
    {
        $log = Log::find($id);
        if (!$log) {
            throw new LogNotFoundException($id);
        }

        // Si no es admin
        if ($user && !$user->hasRole('admin')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Usuario solo puede eliminar sus propios logs
            if ($log->id_profile !== $user->profile->id) {
                throw new ForbiddenException();
            }
        }

        $log->delete();
    }

    public static function createLog(string $action, int $profileId): void
    {
        Log::create([
            'action' => $action,
            'id_profile' => $profileId,
            'date' => now(),
        ]);
    }

    // Get logs from user
    public function getMyHistory(User $user, Request $request)
    {
        if (!$user->profile) throw new ProfileNotAssignedException();
        $request->merge(['id_profile' => $user->profile->id]);
        return $this->index($request);
    }

    public function deleteMyLog(User $user, int $logId): void
    {
        if (!$user->profile) throw new ProfileNotAssignedException();

        $log = $this->getById($logId);

        if ($log->id_profile !== $user->profile->id) {
            throw new ForbiddenException('No tienes permiso para eliminar este elemento');
        }

        $this->destroyById($logId);
    }
}
