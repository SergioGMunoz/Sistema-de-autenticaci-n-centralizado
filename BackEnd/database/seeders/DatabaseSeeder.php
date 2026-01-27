<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Roles creation
        $this->call([
            RoleSeeder::class,
        ]);

        // Create ADMIN when migrate
        $admin = User::factory()->create([
            'email' => 'admin@admin.com',
            'password' => 'admin',
        ]);
        $admin->assignRole('admin');
    }
}
