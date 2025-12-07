<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\MaintenanceRequest;

class MaintenanceRequestController extends Controller
{
    /**
     * Display a listing of the maintenance requests.
     */
    public function index()
    {
        $requests = MaintenanceRequest::all();
        return response()->json($requests);
    }

    /**
     * Store a newly created maintenance request in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'user_id' => 'required|exists:users,id',
            'lounge_id' => 'required|exists:lounges,id',
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'status' => 'string|in:pending,in_progress,completed',
            'requested_at' => 'required|date',
            'completed_at' => 'nullable|date',
        ]);

        $requestModel = MaintenanceRequest::create($validatedData);

        return response()->json($requestModel, 201);
    }

    /**
     * Display the specified maintenance request.
     */
    public function show(MaintenanceRequest $requestModel)
    {
        return response()->json($requestModel);
    }

    /**
     * Update the specified maintenance request in storage.
     */
    public function update(Request $request, MaintenanceRequest $requestModel)
    {
        $validatedData = $request->validate([
            'user_id' => 'exists:users,id',
            'lounge_id' => 'exists:lounges,id',
            'title' => 'string|max:255',
            'description' => 'string',
            'status' => 'string|in:pending,in_progress,completed',
            'requested_at' => 'date',
            'completed_at' => 'nullable|date',
        ]);

        $requestModel->update($validatedData);

        return response()->json($requestModel);
    }

    /**
     * Remove the specified maintenance request from storage.
     */
    public function destroy(MaintenanceRequest $requestModel)
    {
        $requestModel->delete();

        return response()->json(null, 204);
    }
}
