<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Lounge;

class Event extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'title',
        'description',
        'lounge_id',
        'start_time',
        'end_time',
        'organizer',
        'max_attendees',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'start_time' => 'datetime',
        'end_time' => 'datetime',
    ];

    /**
     * Get the lounge that the event is for.
     */
    public function lounge()
    {
        return $this->belongsTo(Lounge::class);
    }
}
