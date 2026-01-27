<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreCardRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; //Cambio a True = Permitir todas las solicitudes para este ejemplo
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'uid' => 'required|string|unique:cards,uid',
            'lost' => 'required|boolean',
            'active' => 'required|boolean',
            'profile_id' => 'required|integer|exists:profiles,id',
        ];
    }
    /** Mensajes de error personalizados */
    public function messages(): array
    {
        return [
            'uid.required' => 'El UID es obligatorio.',
            'uid.unique' => 'Este UID ya está registrado en otra tarjeta.',
            'lost.required' => 'El estado de pérdida es obligatorio.',
            'active.required' => 'El estado de actividad es obligatorio.',
            'profile_id.required' => 'La ID del perfil es obligatoria.',
            'profile_id.exists' => 'El perfil especificado no existe.',
        ];
    }
}
