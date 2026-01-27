<?php

namespace App\Exceptions;

// Generic NotFound Exception
class NotFoundException extends ApiException
{
    public function __construct(string $message = "")
    {
        parent::__construct($message, 'NOT FOUND', 404);
    }
}
