<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLogRequest extends FormRequest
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
            'action' => 'sometimes|string|max:255',
            'id_profile' => 'sometimes|exists:profiles,id'
            // Date is not allowed to be updated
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
            'action.string' => 'La acción debe ser una cadena de texto.',
            'action.max' => 'La acción no puede exceder los 255 caracteres.',

            'id_profile.exists' => 'El perfil especificado no existe.'
        ];
    }
}
