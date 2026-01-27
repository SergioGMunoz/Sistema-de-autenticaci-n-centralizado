<?php

namespace App\Exceptions;

class PermissionNotFoundException extends NotFoundException
{
    public function __construct(int $permissionId)
    {
        parent::__construct("Permission with id: {$permissionId} not found");
    }
}
