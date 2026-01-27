<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\AuthResource;
use App\Http\Resources\UserResource;
use Illuminate\Http\Request;
use App\Services\AuthService;


class AuthController extends Controller
{
    // POST /api/v1/register
    public function register(RegisterRequest $request, AuthService $service)
    {
        $data = $request->validated();
        $result = $service->register($data);

        return response()->json(new AuthResource($result), 201);
    }

    // POST /api/v1/login
    public function login(LoginRequest $request, AuthService $service)
    {
        $data = $request->validated();
        $result = $service->login($data);

        return  response()->json(new AuthResource($result), 200);
    }

    // POST /api/v1/logout
    // Log out all - default
    public function logout(Request $request, AuthService $service)
    {
        $result = $service->logout($request->user());
        return response()->json($result);
    }


    // GET /api/v1/me
    public function me(Request $request)
    {
        return new UserResource($request->user());
    }

    // GET /api/v1/check
    public function check(Request $request, AuthService $service)
    {
        $clientSecret = $request->header('secret');
        $service->check($request->user(), $clientSecret);

        return response()->json('', 200);
    }
}
