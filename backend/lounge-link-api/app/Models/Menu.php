<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Lounge;

class Menu extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'description',
        'price',
        'lounge_id',
        'is_available',
        'category',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'price' => 'decimal:2',
        'is_available' => 'boolean',
    ];

    /**
     * Get the lounge that the menu item is for.
     */
    public function lounge()
    {
        return $this->belongsTo(Lounge::class);
    }
}
