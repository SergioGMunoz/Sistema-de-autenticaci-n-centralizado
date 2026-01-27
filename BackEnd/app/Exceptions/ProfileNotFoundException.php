<?php

namespace App\Exceptions;
class ProfileNotFoundException extends NotFoundException
{
    /**
     * @param string        $message Mensaje opcional para la excepción.
     * @param string|int    $profileId ID del perfil que se intentó encontrar.
     */
    public function __construct(string $message = "El perfil solicitado no fue encontrado.", $profileId = null)
    {
        // marca de error más específico
        $errorCode = 'PROFILE_NOT_FOUND';
        
        // Mensaje más descriptivo si se proporciona el ID
        if ($profileId !== null) {
            $message = "El perfil con ID '{$profileId}' no fue encontrado.";
        }
        
        // Llama al constructor de la clase base (NotFoundException), que a su vez llama a ApiException(message, errorCode, 404)
        parent::__construct($message);
        
        // Sobrescribimos el errorCode con el más específico
        $this->setErrorCode($errorCode);
    }
}