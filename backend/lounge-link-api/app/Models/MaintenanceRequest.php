<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Lounge;

class MaintenanceRequest extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'lounge_id',
        'title',
        'description',
        'status',
        'requested_at',
        'completed_at',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'requested_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    /**
     * Get the user that owns the maintenance request.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the lounge that the maintenance request is for.
     */
    public function lounge()
    {
        return $this->belongsTo(Lounge::class);
    }
}
