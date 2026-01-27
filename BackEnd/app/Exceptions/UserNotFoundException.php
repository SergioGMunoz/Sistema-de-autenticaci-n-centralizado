<?php

namespace App\Exceptions;

class UserNotFoundException extends ApiException
{
    public function __construct($id)
    {
        parent::__construct("User with id {$id} not found", 'NOT FOUND', 404);
    }
}
