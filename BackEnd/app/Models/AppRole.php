<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\AppPermission;

class AppRole extends Model
{
    protected $table = 'app_roles';

    protected $fillable = [
        'name',
        'description',
    ];

    public function permissions()
    {
        return $this->hasMany(AppPermission::class, 'id_role');
    }
}
