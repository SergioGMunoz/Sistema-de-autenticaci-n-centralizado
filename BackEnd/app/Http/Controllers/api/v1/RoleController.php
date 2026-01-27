<?php

namespace App\Http\Controllers\api\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreRoleRequest;
use App\Http\Requests\UpdateRoleRequest;
use App\Http\Resources\RoleResource;
use App\Http\Resources\RoleCollection;
use App\Models\AppRole;
use App\Services\RoleService;
use Illuminate\Http\Request;

class RoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, RoleService $service)
    {
        $roles = $service->getRoles($request->all(), $request->user());
        $result = new RoleCollection($roles);
        return response()->json($result, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreRoleRequest $request, RoleService $service)
    {
        return RoleResource::make(
            $service->createRole($request->validated())
        )->response()->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, int $id, RoleService $service)
    {
        return RoleResource::make(
            $service->getRoleById($id, $request->user())
        );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateRoleRequest $request, int $id, RoleService $service)
    {
        return RoleResource::make(
            $service->updateRole($id, $request->validated(), $request->user())
        );
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, int $id, RoleService $service)
    {
        $service->deleteRole($id, $request->user());
        return response()->noContent();
    }
}
