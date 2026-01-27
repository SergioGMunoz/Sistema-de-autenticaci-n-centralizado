<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Log extends Model
{

    protected $fillable = [
        'action',
        'date',
        'id_profile'
    ];

    protected $casts = [
        'date' => 'datetime'
    ];

    public function profile()
    {
        return $this->belongsTo(Profile::class, 'id_profile');
    }
}
