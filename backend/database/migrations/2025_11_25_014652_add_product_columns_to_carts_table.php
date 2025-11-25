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
        Schema::table('carts', function (Blueprint $table) {
            $table->foreignId('product_id')->nullable()->after('session_id')
                ->constrained('products')->cascadeOnUpdate()->nullOnDelete();
            $table->decimal('quantity', 10, 3)->default(1)->after('product_id');
            $table->decimal('unit_price', 10, 2)->default(0)->after('quantity');
            $table->string('notes')->nullable()->after('unit_price');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('carts', function (Blueprint $table) {
            $table->dropForeign(['product_id']);
            $table->dropColumn(['product_id', 'quantity', 'unit_price', 'notes']);
        });
    }
};
