<?php

namespace App\Exceptions;

class CardNotFoundException extends NotFoundException
{
    /**
     * @param string        $message Mensaje opcional para la excepción.
     * @param string|int    $cardId ID de la tarjeta que se intentó encontrar.
     */
    public function __construct(string $message = "La tarjeta solicitada no fue encontrada.", $cardId = null)
    {
        // marca de error más específico
        $errorCode = 'CARD_NOT_FOUND';

        // Mensaje más descriptivo si se proporciona el ID
        if ($cardId !== null) {
            $message = "La tarjeta con ID '{$cardId}' no fue encontrada.";
        }

        // Llama al constructor de la clase base (NotFoundException), que a su vez llama a ApiException(message, errorCode, 404)
        parent::__construct($message);

        // Sobrescribimos el errorCode con el más específico
        $this->setErrorCode($errorCode);
    }
}
