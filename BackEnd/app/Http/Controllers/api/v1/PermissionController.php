<?php

namespace App\Http\Controllers\api\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePermissionRequest;
use App\Http\Requests\UpdatePermissionRequest;
use App\Http\Resources\PermissionResource;
use App\Http\Resources\PermissionCollection;
use App\Models\AppPermission;
use App\Services\PermissionService;
use Illuminate\Http\Request;

class PermissionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, PermissionService $service)
    {
        $permissions = $service->getPermissions($request->all(), $request->user());
        $result = new PermissionCollection($permissions);
        return response()->json($result, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePermissionRequest $request, PermissionService $service)
    {
        return PermissionResource::make(
            $service->createPermission($request->validated(), $request->user())
        )->response()->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id, PermissionService $service, Request $request)
    {
        return PermissionResource::make(
            $service->getPermissionById($id, $request->user())
        );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePermissionRequest $request, int $id, PermissionService $service)
    {
        return PermissionResource::make(
            $service->updatePermission($id, $request->validated(), $request->user())
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id, PermissionService $service, Request $request)
    {
        $service->deletePermission($id, $request->user());
        return response()->noContent();
    }
}
