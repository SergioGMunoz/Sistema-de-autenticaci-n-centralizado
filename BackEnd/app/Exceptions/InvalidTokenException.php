<?php

namespace App\Exceptions;

class InvalidTokenException extends ApiException
{
    public function __construct(string $message = "El token proporcionado no es válido")
    {
        parent::__construct($message, 'INVALID_TOKEN', 401);
    }
}
