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
        Schema::create('items', function (Blueprint $table) {
            $table->id();
            $table->string('name')->comment('The name of the item');
            $table->text('description')->nullable()->comment('Detailed description of the item');
            $table->string('category')->nullable()->comment('Item category for organization');
            $table->integer('quantity')->default(1)->comment('Current quantity of the item');
            $table->decimal('price', 10, 2)->nullable()->comment('Price per unit');
            $table->string('location')->nullable()->comment('Where the item is stored');
            $table->enum('status', ['active', 'inactive', 'maintenance'])->default('active')->comment('Current status of the item');
            $table->foreignId('created_by')->constrained('users');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('name');
            $table->index('category');
            $table->index('status');
            $table->index('created_by');
            $table->index(['status', 'created_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('items');
    }
};