<?php

namespace App\Exceptions;

class ClientSecretNotFoundException extends ApiException
{
    public function __construct(string $message = "El client_secret proporcionado no fue encontrado")
    {
        parent::__construct($message, 'CLIENT_SECRET_NOT_FOUND', 401);
    }
}
