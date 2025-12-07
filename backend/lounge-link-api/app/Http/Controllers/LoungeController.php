<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Lounge;

class LoungeController extends Controller
{
    /**
     * Display a listing of the lounges.
     */
    public function index()
    {
        $lounges = Lounge::all();
        return response()->json($lounges);
    }

    /**
     * Store a newly created lounge in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'location' => 'required|string|max:255',
            'capacity' => 'required|integer|min:1',
            'is_available' => 'boolean',
            'manager_id' => 'required|exists:users,id',
        ]);

        $lounge = Lounge::create($validatedData);

        return response()->json($lounge, 201);
    }

    /**
     * Display the specified lounge.
     */
    public function show(Lounge $lounge)
    {
        return response()->json($lounge);
    }

    /**
     * Update the specified lounge in storage.
     */
    public function update(Request $request, Lounge $lounge)
    {
        $validatedData = $request->validate([
            'name' => 'string|max:255',
            'description' => 'nullable|string',
            'location' => 'string|max:255',
            'capacity' => 'integer|min:1',
            'is_available' => 'boolean',
            'manager_id' => 'exists:users,id',
        ]);

        $lounge->update($validatedData);

        return response()->json($lounge);
    }

    /**
     * Remove the specified lounge from storage.
     */
    public function destroy(Lounge $lounge)
    {
        $lounge->delete();

        return response()->json(null, 204);
    }
}
