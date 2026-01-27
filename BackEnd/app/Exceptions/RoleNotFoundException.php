<?php

namespace App\Exceptions;

class RoleNotFoundException extends NotFoundException
{
    public function __construct(int $roleId)
    {
        parent::__construct("Role with id: {$roleId} not found");
    }
}
