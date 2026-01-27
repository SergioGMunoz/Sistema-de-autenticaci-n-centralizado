<?php

namespace App\Exceptions;

class PermissionAlreadyExistsException extends ConflictException
{
    public function __construct(int $profileId, int $appId, int $roleId)
    {
        parent::__construct(
            "Permission with this combination of Profile ({$profileId}), App ({$appId}) and Role ({$roleId}) already exists."
        );
    }
}
