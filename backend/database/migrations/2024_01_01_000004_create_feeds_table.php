<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('feeds', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('type');
            $table->decimal('protein', 5, 2)->nullable();
            $table->decimal('fat', 5, 2)->nullable();
            $table->decimal('fiber', 5, 2)->nullable();
            $table->decimal('moisture', 5, 2)->nullable();
            $table->text('description')->nullable();
            $table->string('applicable_species')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('feeds');
    }
};

