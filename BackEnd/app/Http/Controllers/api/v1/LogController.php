<?php

namespace App\Http\Controllers\api\v1;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLogRequest;
use App\Http\Requests\UpdateLogRequest;
use App\Http\Resources\LogCollection;
use App\Http\Resources\LogResource;
use App\Services\LogService;
use Illuminate\Http\Request;

class LogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, LogService $logService)
    {
        $logs = $logService->index($request, $request->user());
        return response()->json(new LogCollection($logs), 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreLogRequest $storeLogRequest, LogService $logService)
    {
        $log = $logService->store($storeLogRequest->validated(), $storeLogRequest->user());
        return response()->json(new LogResource($log), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(int $id, LogService $logService, Request $request)
    {
        $log = $logService->getById($id, $request->user());
        return response()->json(new LogResource($log), 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateLogRequest $updateLogRequest, int $id, LogService $logService)
    {
        $log = $logService->updateById($updateLogRequest->validated(), $id, $updateLogRequest->user());
        return response()->json(new LogResource($log), 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(int $id, LogService $logService, Request $request)
    {
        $logService->destroyById($id, $request->user());
        return response()->json(null, 204);
    }


    // Get history from an user
    public function myHistory(Request $request, LogService $logService)
    {
        $logs = $logService->getMyHistory($request->user(), $request);
        return response()->json(new LogCollection($logs));
    }

    // Delete history element from an user
    public function deleteMyLog(Request $request, int $id, LogService $logService)
    {
        $logService->deleteMyLog($request->user(), $id);
        return response()->json(null, 200);
    }
}
