<?php

namespace App\Exceptions;

class ClientSecretGenerationException extends ApiException
{
    public function __construct(string $message = "No se pudo generar el client_secret automáticamente")
    {
        parent::__construct($message, 'CLIENT_SECRET_GENERATION_FAILED', 500);
    }
}
