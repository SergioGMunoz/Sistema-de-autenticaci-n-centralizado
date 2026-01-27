<?php

namespace App\Exceptions;

class InvalidCredentialsException extends ApiException
{
    public function __construct(string $message = "Las credenciales no son correctas")
    {
        parent::__construct($message, 'UNAUTHORIZED', 401);
    }
}
