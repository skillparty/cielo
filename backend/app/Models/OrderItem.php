<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'product_id',
        'combo_id',
        'item_type',
        'name',
        'description',
        'quantity',
        'unit',
        'unit_price',
        'subtotal',
        'metadata',
    ];

    protected $casts = [
        'quantity' => 'decimal:3',
        'unit_price' => 'decimal:2',
        'subtotal' => 'decimal:2',
        'metadata' => 'array',
    ];

    // Relaciones
    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class);
    }

    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }

    // Métodos de utilidad
    public function calculateTotal(): float
    {
        return $this->quantity * $this->unit_price;
    }

    // Boot method para calcular el total automáticamente
    public static function boot()
    {
        parent::boot();
        
        static::saving(function ($orderItem) {
            $orderItem->subtotal = $orderItem->calculateTotal();
        });
    }
}