<?php

namespace App\Exceptions;

use Exception;

class ApiException extends Exception
{
    private string $errorCode;
    private int $statusCode;
    private string $data;

    public function __construct(string $message = "", string $errorCode = 'ERROR', int $statusCode = 500, string $data = "")
    {
        parent::__construct($message);
        $this->errorCode = $errorCode;
        $this->statusCode = $statusCode;
        $this->data = $data;
    }

    // Getters y Setters
    public function getErrorCode(): string
    {
        return $this->errorCode;
    }

    public function setErrorCode(string $errorCode): void
    {
        $this->errorCode = $errorCode;
    }

    public function getStatusCode(): int
    {
        return $this->statusCode;
    }

    public function setStatusCode(int $statusCode): void
    {
        $this->statusCode = $statusCode;
    }

    public function getData(): string
    {
        return $this->data;
    }

    public function setData(string $data): void
    {
        $this->data = $data;
    }
}
