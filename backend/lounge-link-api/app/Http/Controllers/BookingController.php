<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Booking;

class BookingController extends Controller
{
    /**
     * Display a listing of the bookings.
     */
    public function index()
    {
        $bookings = Booking::all();
        return response()->json($bookings);
    }

    /**
     * Store a newly created booking in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'user_id' => 'required|exists:users,id',
            'lounge_id' => 'required|exists:lounges,id',
            'start_time' => 'required|date',
            'end_time' => 'required|date|after:start_time',
            'status' => 'string|in:pending,approved,rejected,completed',
            'purpose' => 'nullable|string',
        ]);

        $booking = Booking::create($validatedData);

        return response()->json($booking, 201);
    }

    /**
     * Display the specified booking.
     */
    public function show(Booking $booking)
    {
        return response()->json($booking);
    }

    /**
     * Update the specified booking in storage.
     */
    public function update(Request $request, Booking $booking)
    {
        $validatedData = $request->validate([
            'user_id' => 'exists:users,id',
            'lounge_id' => 'exists:lounges,id',
            'start_time' => 'date',
            'end_time' => 'date|after:start_time',
            'status' => 'string|in:pending,approved,rejected,completed',
            'purpose' => 'nullable|string',
        ]);

        $booking->update($validatedData);

        return response()->json($booking);
    }

    /**
     * Remove the specified booking from storage.
     */
    public function destroy(Booking $booking)
    {
        $booking->delete();

        return response()->json(null, 204);
    }
}
