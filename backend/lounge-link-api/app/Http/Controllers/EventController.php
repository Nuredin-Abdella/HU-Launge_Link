<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Event;

class EventController extends Controller
{
    /**
     * Display a listing of the events.
     */
    public function index()
    {
        $events = Event::all();
        return response()->json($events);
    }

    /**
     * Store a newly created event in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'lounge_id' => 'required|exists:lounges,id',
            'start_time' => 'required|date',
            'end_time' => 'required|date|after:start_time',
            'organizer' => 'required|string|max:255',
            'max_attendees' => 'required|integer|min:1',
        ]);

        $event = Event::create($validatedData);

        return response()->json($event, 201);
    }

    /**
     * Display the specified event.
     */
    public function show(Event $event)
    {
        return response()->json($event);
    }

    /**
     * Update the specified event in storage.
     */
    public function update(Request $request, Event $event)
    {
        $validatedData = $request->validate([
            'title' => 'string|max:255',
            'description' => 'nullable|string',
            'lounge_id' => 'exists:lounges,id',
            'start_time' => 'date',
            'end_time' => 'date|after:start_time',
            'organizer' => 'string|max:255',
            'max_attendees' => 'integer|min:1',
        ]);

        $event->update($validatedData);

        return response()->json($event);
    }

    /**
     * Remove the specified event from storage.
     */
    public function destroy(Event $event)
    {
        $event->delete();

        return response()->json(null, 204);
    }
}
