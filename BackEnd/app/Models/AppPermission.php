<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AppPermission extends Model
{
    protected $table = 'app_permissions';

    protected $fillable = [
        'id_profile',
        'id_role',
        'id_app'
    ];

    public function profile()
    {
        return $this->belongsTo(Profile::class, 'id_profile');
    }

    public function role()
    {
        return $this->belongsTo(AppRole::class, 'id_role');
    }
    public function app()
    {
        return $this->belongsTo(App::class, 'id_app');
    }
}
