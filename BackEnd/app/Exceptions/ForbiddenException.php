<?php

namespace App\Exceptions;

class ForbiddenException extends ApiException
{
    public function __construct(string $message = 'No tienes permiso para realizar esta acción')
    {
        parent::__construct($message, 'FORBIDDEN', 403);
    }
}
