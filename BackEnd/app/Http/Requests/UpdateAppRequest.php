<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAppRequest extends FormRequest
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
            'name' => 'sometimes|string|max:255',
            'active' => 'sometimes|boolean',
            'client_secret' => 'sometimes|string|max:255',

        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'El nombre de la aplicación es obligatorio.',
            'name.string' => 'El nombre debe ser una cadena de texto.',
            'name.max' => 'El nombre no puede exceder los 255 caracteres.',

            'active.boolean' => 'El campo activo debe ser verdadero o falso.',

            'client_secret.required' => 'El código secreto del cliente es obligatorio.',
            'client_secret.string' => 'El código secreto  del cliente debe ser una cadena de texto.',
            'client_secret.max' => 'El secreto del cliente no puede exceder los 255 caracteres.'
        ];
    }
}
