<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class App extends Model
{
    protected $fillable = [
        'name',
        'active',
        'client_secret'
    ];

    protected $casts = [
        'active' => 'boolean'
    ];

    public function permissions()
    {
        return $this->hasMany(AppPermission::class, 'id_app');
    }
}
