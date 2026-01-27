<?php

namespace App\Exceptions;

class UnauthorizedException extends ApiException
{
    public function __construct(string $message = 'No tienes permiso para acceder a esta aplicación')
    {
        parent::__construct($message, 'UNAUTHORIZED', 401);
    }
}
