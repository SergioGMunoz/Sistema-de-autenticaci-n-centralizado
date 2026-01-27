<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class RegisterRequest extends FormRequest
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
            'name' => ['required', 'string', 'min:3', 'max:50'],
            'email' => ['required', 'email', 'min:3', 'max:50', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'max:16', 'confirmed'],
            'password_confirmation' => ['required', 'string'],
        ];
    }

    // Mensajes personalizados para lor errores
    public function messages(): array
    {
        return [
            'name.required' => 'El nombre es obligatorio.',
            'name.max' => 'El nombre no puede ser mas largo que 50 caracteres.',
            'name.min' => 'El nombre no puede ser mas corto que 3 caracteres.',
            'email.max' => 'El mail no puede ser mas largo que 50 caracteres.',
            'email.min' => 'El mail no puede ser mas corto que 3 caracteres.',
            'email.required' => 'El correo electrónico es obligatorio.',
            'email.email' => 'El correo electrónico debe tener un formato mail@empresa.dominio',
            'email.unique' => 'Este correo electrónico ya está registrado.',
            'password.required' => 'La contraseña es obligatoria.',
            'password.min' => 'La contraseña debe tener al menos 8 caracteres.',
            'password.max' => 'La contraseña no puede exceder los 16 caracteres.',
            'password_confirmation.required' => 'La confirmación de contraseña es obligatoria.',
            'password.confirmed' => 'Las contraseñas no coinciden.',
        ];
    }
}
