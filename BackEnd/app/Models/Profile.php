<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{

    protected $fillable = [
        'user_id',
        'name'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function cards()
    {
        return $this->hasMany(Card::class);
    }

    public function permissions()
    {
        return $this->hasMany(AppPermission::class, 'id_profile');
    }

    public function logs()
    {
        return $this->hasMany(Log::class, 'id_profile');
    }
}
