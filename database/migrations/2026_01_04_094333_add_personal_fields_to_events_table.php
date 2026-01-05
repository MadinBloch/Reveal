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
        Schema::table('events', function (Blueprint $table) {
            $table->string('sender_name')->after('id');
            $table->string('receiver_name')->after('sender_name');
            $table->string('template')->default('romantic')->after('receiver_name');
            $table->boolean('is_free')->default(true)->after('template');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('events', function (Blueprint $table) {
                $table->dropColumn([
                'sender_name',
                'receiver_name',
                'template',
                'is_free',
            ]);
        });
    }
};
