<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Card extends Model
{

    protected $fillable = [
        'uid',
        'lost',
        'active',
        'profile_id'
    ];

    protected $casts = [
        'lost' => 'boolean',
        'active' => 'boolean'
    ];

    public function profile()
    {
        return $this->belongsTo(Profile::class);
    }
}
