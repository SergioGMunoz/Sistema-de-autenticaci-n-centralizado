<?php

namespace App\Http\Controllers\api\v1;

use App\Http\Controllers\Controller;
use App\Models\Profile;

// Form Requests
use App\Http\Requests\StoreProfileRequest;
use App\Http\Requests\UpdateProfileRequest;
// Resources
use App\Http\Resources\ProfileResource;
use App\Http\Resources\ProfileCollection;
// Servicio
use App\Services\ProfileService;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    protected ProfileService $profileService; // Inyección de dependencia del servicio

    // Inyección de dependencias del ProfileService
    public function __construct(ProfileService $profileService)
    {
        $this->profileService = $profileService;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        // Usa el servicio para obtener perfiles con paginación
        $profiles = $this->profileService->getProfiles($request);

        // Devuelve la colección de perfiles usando ProfileCollection
        //return new ProfileCollection($profiles);
        return response()->json(new ProfileCollection($profiles), 200);
    }
    /**
     * Store a newly created resource in storage.
     */

    // Valida y crea un nuevo profile con nombre y email únicos
    // Inyecta StoreProfileRequest (La validación ocurre automáticamente)
    public function store(StoreProfileRequest $request)
    {
        $validatedData = $request->validated();

        // Delega la creación al servicio
        $profile = $this->profileService->createProfile($validatedData);

        // Código de estado 201 Created
        //return new ProfileResource($profile); // ya cumple el 2º requisito
        return response()->json(new ProfileResource($profile), 201);
    }

    /**
     * Display the specified resource.
     */

    //Devuelve un profile específico

    public function show(Request $request, int $id)
    {
        // El servicio lanza ProfileNotFoundException (404 JSON) si no existe.
        $profile = $this->profileService->getProfileById($id, $request->user());
        return response()->json(new ProfileResource($profile), 200);
    }

    /**
     * Update the specified resource in storage.
     */

    // Actualiza el profile con validación (email debe ser único excepto el actual)
    public function update(UpdateProfileRequest $request, int $profile)
    {
        $validatedData = $request->validated();
        // El servicio busca por ID y actualiza, o lanza ProfileNotFoundException.

        $profile = $this->profileService->updateProfile($profile, $validatedData, $request->user());
        // Devuelve el recurso actualizado usando ProfileResource

        return response()->json(new ProfileResource($profile), 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    // Elimina el profile y devuelve 204 si no hay contenido
    public function destroy(Request $request, int $id, ProfileService $service)
    {
        $service->destroyById($id, $request->user()); // Llama al método del servicio para eliminar
        return response()->json(null, 200);
    }

    public function myProfile(Request $request, ProfileService $service)
    {
        $profile = $service->myProfile($request->user());
        return response()->json(new ProfileResource($profile), 200);
    }

    public function updateMyProfile(UpdateProfileRequest $request, ProfileService $service)
    {
        $profile = $service->updateMyProfile($request->user(), $request->validated());
        return response()->json(new ProfileResource($profile), 200);
    }
}
