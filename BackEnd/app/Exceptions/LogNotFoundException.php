<?php

namespace App\Exceptions;


class LogNotFoundException extends NotFoundException
{
    public function __construct($id)
    {
        parent::__construct("Log with id: $id not found");
    }
}
