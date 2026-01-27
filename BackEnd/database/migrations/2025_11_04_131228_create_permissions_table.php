<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('app_permissions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('id_profile')->constrained('profiles')->onDelete('cascade');
            $table->foreignId('id_app')->constrained('apps')->onDelete('cascade');
            $table->foreignId('id_role')->constrained('app_roles')->onDelete('cascade');
            $table->timestamps();

            // Evitar duplicados de permisos
            $table->unique(['id_profile', 'id_app', 'id_role']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('app_permissions');
    }
};
