<?php

namespace App\Exceptions;

class PermissionDuplicateException extends ConflictException
{
    public function __construct(int $profileId, int $appId, int $roleId)
    {
        parent::__construct(
            "The new combination of Profile ({$profileId}), App ({$appId}) and Role ({$roleId}) is already assigned to another permission."
        );
    }
}
