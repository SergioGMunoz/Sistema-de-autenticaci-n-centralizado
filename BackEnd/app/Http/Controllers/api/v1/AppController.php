<?php

namespace App\Http\Controllers\api\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAppRequest;
use App\Http\Requests\UpdateAppRequest;
use App\Http\Resources\AppResource;
use App\Http\Resources\AppCollection;
use App\Services\AppService;
use Illuminate\Http\Request;



class AppController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, AppService $service)
    {
        $app = $service->index($request);
        $result = new AppCollection($app);
        return response()->json($result, 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreAppRequest $request, AppService $service)
    {
        $app = $service->store($request, $request->validated());
        return response()->json(new AppResource($app), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, int $id, AppService $service)
    {
        $app = $service->getById($request->user(), $id);
        return response()->json(new AppResource($app), 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateAppRequest $request, int $id, AppService $service)
    {
        $v = $request->validated();
        $app = $service->updateById($request, $v, $id);
        return response()->json(new AppResource($app), 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, int $id, AppService $service)
    {
        $service->destroyById($request, $id);
        // Devuelve error 204 No Content
        return response()->json(null, 200);
    }
}
