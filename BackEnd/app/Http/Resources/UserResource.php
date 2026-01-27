<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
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
            'email' => $this->email,
            'password_changed_at' => $this->password_changed_at,

            // Roles that user has
            'roles' => $this->getRoleNames(),

            // Profile relationship
            'profile' => ProfileResource::make($this->whenLoaded('profile')),
        ];
    }
}
