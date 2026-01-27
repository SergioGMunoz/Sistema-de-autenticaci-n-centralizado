<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateCardRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Permitir todas las solicitudes para este ejemplo
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $cardId = $this->route('card');
        return [
            // Todos los campos son opcionales en la actualización.
            'uid' => 'sometimes|string|unique:cards,uid,' . $cardId,
            'lost' => 'sometimes|boolean',
            'active' => 'sometimes|boolean',
            // Solo se valida si se envía el campo.
            'id_profile' => 'sometimes|integer|exists:profiles,id',
        ];
    }

    // Errores personalizados
    public function messages(): array
    {
        return [
            'uid.string' => 'El UID debe ser una cadena de texto.',
            'uid.unique' => 'Este UID ya está registrado en otra tarjeta.',
            'lost.boolean' => 'El estado de pérdida debe ser true o false.',
            'active.boolean' =>  'El estado de pérdida debe ser true o false.',
            'id_profile.exists' => 'El perfil no existe.',
        ];
    }
}
