<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Feedback;

class FeedbackController extends Controller
{
    /**
     * Display a listing of the feedback.
     */
    public function index()
    {
        $feedback = Feedback::all();
        return response()->json($feedback);
    }

    /**
     * Store a newly created feedback in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'user_id' => 'required|exists:users,id',
            'lounge_id' => 'required|exists:lounges,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string',
            'type' => 'string|in:general,maintenance,suggestion',
        ]);

        $feedback = Feedback::create($validatedData);

        return response()->json($feedback, 201);
    }

    /**
     * Display the specified feedback.
     */
    public function show(Feedback $feedback)
    {
        return response()->json($feedback);
    }

    /**
     * Update the specified feedback in storage.
     */
    public function update(Request $request, Feedback $feedback)
    {
        $validatedData = $request->validate([
            'user_id' => 'exists:users,id',
            'lounge_id' => 'exists:lounges,id',
            'rating' => 'integer|min:1|max:5',
            'comment' => 'nullable|string',
            'type' => 'string|in:general,maintenance,suggestion',
        ]);

        $feedback->update($validatedData);

        return response()->json($feedback);
    }

    /**
     * Remove the specified feedback from storage.
     */
    public function destroy(Feedback $feedback)
    {
        $feedback->delete();

        return response()->json(null, 204);
    }
}
