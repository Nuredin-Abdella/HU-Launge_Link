<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\User;
use App\Models\Booking;
use App\Models\Feedback;
use App\Models\MaintenanceRequest;
use App\Models\Event;
use App\Models\Menu;

class Lounge extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'description',
        'location',
        'capacity',
        'is_available',
        'manager_id',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'is_available' => 'boolean',
    ];

    /**
     * Get the manager that owns the lounge.
     */
    public function manager()
    {
        return $this->belongsTo(User::class, 'manager_id');
    }

    /**
     * Get the bookings for the lounge.
     */
    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    /**
     * Get the feedback for the lounge.
     */
    public function feedback()
    {
        return $this->hasMany(Feedback::class);
    }

    /**
     * Get the maintenance requests for the lounge.
     */
    public function maintenanceRequests()
    {
        return $this->hasMany(MaintenanceRequest::class);
    }

    /**
     * Get the events for the lounge.
     */
    public function events()
    {
        return $this->hasMany(Event::class);
    }

    /**
     * Get the menus for the lounge.
     */
    public function menus()
    {
        return $this->hasMany(Menu::class);
    }
}
