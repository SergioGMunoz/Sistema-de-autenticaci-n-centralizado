<?php

namespace App\Exceptions;

use Exception;
use Illuminate\Http\JsonResponse;

class ProfileNotAssignedException extends Exception
{
    public function render(): JsonResponse
    {
        return response()->json([
            'message' => 'El usuario no tiene un perfil asignado',
            'error' => 'profile_not_assigned'
        ], 404);
    }
}
