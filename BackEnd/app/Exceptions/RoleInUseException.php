<?php

namespace App\Exceptions;

class RoleInUseException extends ConflictException
{
    public function __construct(int $roleId, int $permissionsCount)
    {
        parent::__construct(
            "Cannot delete Role (id: {$roleId}) because it has {$permissionsCount} permission(s) associated."
        );
    }
}
