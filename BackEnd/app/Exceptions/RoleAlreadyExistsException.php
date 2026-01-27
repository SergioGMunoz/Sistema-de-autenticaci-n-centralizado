<?php

namespace App\Exceptions;

class RoleAlreadyExistsException extends ConflictException
{
    public function __construct(string $roleName)
    {
        parent::__construct("Role with name '{$roleName}' already exists.");
    }
}
