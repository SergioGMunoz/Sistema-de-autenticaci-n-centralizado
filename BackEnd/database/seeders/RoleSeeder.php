<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // API roles ->
        // Access to:
        Role::firstOrCreate(['name' => 'admin']); // Full access
        Role::firstOrCreate(['name' => 'teacher']); // Can modify profiles
        Role::firstOrCreate(['name' => 'student']); // Default (only their data)
    }
}
