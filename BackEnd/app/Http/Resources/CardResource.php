<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CardResource extends JsonResource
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
            'uid' => $this->uid,
            'lost' => (bool) $this->lost,
            'active' => (bool) $this->active,
            'profile_id' => $this->profile_id,
            // 'created_at' => $this->created_at,
            // 'updated_at' => $this->updated_at,
            'profile' => ProfileResource::make($this->whenLoaded('profile'))
        ];
    }
}
