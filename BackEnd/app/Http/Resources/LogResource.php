<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LogResource extends JsonResource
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
            'action' => $this->action,
            'id_profile' => $this->id_profile,
            'date' => $this->date,

            // Relations - whenLoaded -> Solo incluye este campo si solicita
            'profile' => ProfileResource::make($this->whenLoaded('profile'))
        ];
    }
}
