<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AppResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'active' => $this->active,
            'client_secret' => $this->client_secret,
            // Relations collection (JsonResource method)
            /// Applies the structure of its Resource

            // whenLoaded -> Solo incluir si permissions está cargado
            // pluck extrae solo el campo role de cada permission
            // https://laravel.com/docs/11.x/collections#method-pluck
            // filter() para eliminar nulos
            // unique('id') elimina roles duplicados

            'roles' => RoleResource::collection(
                $this->whenLoaded('permissions', function () {
                    return $this->permissions->pluck('role')->filter()->unique('id');
                })
            ),
            'profiles' => ProfileResource::collection(
                $this->whenLoaded('permissions', function () {
                    return $this->permissions->pluck('profile')->filter()->unique('id');
                })
            )
        ];
    }
}
