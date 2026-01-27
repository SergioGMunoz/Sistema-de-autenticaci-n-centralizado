<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StorePermissionRequest extends FormRequest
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
            'id_profile' => 'required|integer|exists:profiles,id',
            'id_app' => 'required|integer|exists:apps,id',
            'id_role' => 'required|integer|exists:app_roles,id'
        ];
    }

    public function messages(): array
    {
        return [
            'id_profile.required' => 'El perfil es obligatorio.',
            'id_profile.integer' => 'El perfil debe ser un número entero.',
            'id_profile.exists' => 'El perfil seleccionado no existe.',

            'id_app.required' => 'La aplicación es obligatoria.',
            'id_app.integer' => 'La aplicación debe ser un número entero.',
            'id_app.exists' => 'La aplicación seleccionada no existe.',

            'id_role.required' => 'El rol es obligatorio.',
            'id_role.integer' => 'El rol debe ser un número entero.',
            'id_role.exists' => 'El rol seleccionado no existe.'
        ];
    }
}
