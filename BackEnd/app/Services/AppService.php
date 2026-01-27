<?php

namespace App\Services;

use App\Exceptions\AppNotFoundException;
use App\Exceptions\ClientSecretGenerationException;
use App\Exceptions\ConflictException;
use App\Exceptions\ForbiddenException;
use App\Exceptions\ProfileNotFoundException;
use App\Exceptions\UnauthorizedException;
use App\Models\App;
use App\Models\User;
use Illuminate\Http\Request;
use App\Utils\ValidationHelper;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;

class AppService
{
    // Index
    public function index(Request $request)
    {
        // Valores por defecto validacion
        $minPerPage = 10;
        $maxPerPage = 50;

        // https://laravel.com/docs/11.x/eloquent
        $query = App::query();

        // NO Admin
        $user = $request->user();
        if ($user && !$user->hasRole('admin')) {
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            $query->join('app_permissions', 'apps.id', '=', 'app_permissions.id_app')
                ->join('profiles', 'app_permissions.id_profile', '=', 'profiles.id')
                ->where('profiles.user_id', $user->id)
                ->select('apps.*')
                ->distinct();
        }

        // FILTROS
        // Filtrar por nombre (O futuros campos especificos)
        $name = $request->query('name');
        if ($name !== null) {
            $query->where('name', 'like', "%{$name}%");
        } else {
            // Filtrado generico Query
            $search = $request->query('search');
            if ($search !== null) {
                $query->where('name', 'like', "%{$search}%");
            }
        }

        // Filtrar por active
        $active = $request->query('active');
        if ($active !== null) {
            $isActive = (int)$active;
            $query->where('active', $isActive);
        }

        // RELACIONES con Include
        $include = $request->query('include');

        if ($include !== null) {
            // Convertir string a array
            $includeArray = is_array($include) ? $include : explode(',', $include);

            // Relaciones permitidas
            $allowedInclude = [
                'permissions.role',
                'permissions.profile'
            ];

            // Compara arrays y devuelve los valores que existen en ambos
            $validInclude = array_intersect($includeArray, $allowedInclude);

            if (!empty($validInclude)) {
                $query->with($validInclude);
            }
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
        if (!in_array($sort, ['id', 'name', 'active'])) {
            $sort = 'id';
        }

        // Validar orden
        if (!in_array($order, ['asc', 'desc'])) {
            $order = 'asc';
        }

        $query->orderBy($sort, $order);

        // Pagination
        $app = $query->paginate($perPage, ['*'], 'page', $page);
        //Log::info(json_encode($app));

        // RETURN
        return $app;
    }

    // Show
    public function getById(User $user, $id): App
    {
        // Aplicación no existe
        $app = App::find($id);
        if (!$app) {
            throw new AppNotFoundException($id);
        }

        // Si no es admin
        if (!$user->hasRole('admin')) {
            // No tiene perfil
            if (!$user->profile) {
                throw new ProfileNotFoundException();
            }

            // Usuario tiene permisos sobre la app user->porifle->permission->app
            $hasPermission = App::where('id', $id)
                ->whereHas('permissions', function ($query) use ($user) {
                    $query->where('id_profile', $user->profile->id);
                })
                ->exists();

            if (!$hasPermission) {
                throw new UnauthorizedException();
            }
        }

        return $app;
    }

    // Store
    public function store(Request $request, array $data): App
    {
        // Si no es admin
        $user = $request->user();
        if ($user && !$user->hasRole('admin')) {
            throw new UnauthorizedException();
        }

        // Exception unique name
        if (App::where('name', $data['name'])->exists()) {
            throw new ConflictException("Name for the App is already in use.");
        }

        // Create Client Secret Key
        if (empty($data['client_secret'])) {
            $response = Http::withOptions(['verify' => false])
                ->retry(3, 100)
                ->get('https://generate-random.org/api/v1/generate/api-keys?count=1&include_secret=false&length=32&format=alphanumeric&prefix=cs');

            $responseData = $response->json();

            if ($response->successful() && isset($responseData['success']) && $responseData['success'] && isset($responseData['data'][0])) {
                $data['client_secret'] = $responseData['data'][0];
            } else {
                throw new ClientSecretGenerationException();
            }
        }

        return App::create($data);
    }

    // Update
    public function updateById(Request $request, $data, $id): App
    {
        // Si no es admin
        $user = $request->user();
        if ($user && !$user->hasRole('admin')) {
            throw new UnauthorizedException();
        }

        // App not found
        $app = App::find($id);
        if (!$app) {
            throw new AppNotFoundException($id);
        }

        // Exception unique name (only when name changes)
        if (isset($data['name']) && $data['name'] !== $app->name) {
            if (App::where('name', $data['name'])->exists()) {
                throw new ConflictException("Name for the App is already in use.");
            }
        }

        $app->update($data);
        return $app;
    }

    // Destroy
    public function destroyById(Request $request, $id): Void
    {
        // Si no es admin
        $user = $request->user();
        if ($user && !$user->hasRole('admin')) {
            throw new UnauthorizedException();
        }

        $app = App::find($id);
        if (!$app) {
            throw new AppNotFoundException($id);
        }
        $app->delete();
    }
}
