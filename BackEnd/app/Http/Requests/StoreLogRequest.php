<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreLogRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'action' => 'required|string|max:255',
            'id_profile' => 'required|exists:profiles,id',
            'date' => 'required|date'
        ];
    }

    /**
     * Get custom validation messages.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'action.required' => 'La acción del log es obligatoria.',
            'action.string' => 'La acción debe ser una cadena de texto.',
            'action.max' => 'La acción no puede exceder los 255 caracteres.',

            'id_profile.required' => 'El ID del perfil es obligatorio.',
            'id_profile.exists' => 'El perfil especificado no existe.',

            'date.required' => 'La fecha del log es obligatoria.',
            'date.date' => 'La fecha debe tener un formato válido.'
        ];
    }
}
