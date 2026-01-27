<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreProfileRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; // Cambio a true = Permitir todas las solicitudes para este ejemplo
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'user_id' => 'required|integer|exists:users,id|unique:profiles,user_id',
            'name' => 'required|string|max:255',
        ];
    }
    //**// Mensajes de error personalizados
    public function messages(): array
    {
        return [
            'user_id.required' => 'El ID de usuario es obligatorio.',
            'user_id.exists' => 'El usuario especificado no existe.',
            'user_id.unique' => 'Este usuario ya tiene un perfil asociado.',
            'name.required' => 'El nombre es obligatorio.',
        ];
    }
}
