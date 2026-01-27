<?php

namespace App\Exceptions;


class AppNotFoundException extends NotFoundException
{
    public function __construct($id)
    {
        parent::__construct("App with id: $id not found");
    }
}
