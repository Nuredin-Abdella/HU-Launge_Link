<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Menu;

class MenuController extends Controller
{
    /**
     * Display a listing of the menu items.
     */
    public function index()
    {
        $menus = Menu::all();
        return response()->json($menus);
    }

    /**
     * Store a newly created menu item in storage.
     */
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'lounge_id' => 'required|exists:lounges,id',
            'is_available' => 'boolean',
            'category' => 'required|string|max:255',
        ]);

        $menu = Menu::create($validatedData);

        return response()->json($menu, 201);
    }

    /**
     * Display the specified menu item.
     */
    public function show(Menu $menu)
    {
        return response()->json($menu);
    }

    /**
     * Update the specified menu item in storage.
     */
    public function update(Request $request, Menu $menu)
    {
        $validatedData = $request->validate([
            'name' => 'string|max:255',
            'description' => 'nullable|string',
            'price' => 'numeric|min:0',
            'lounge_id' => 'exists:lounges,id',
            'is_available' => 'boolean',
            'category' => 'string|max:255',
        ]);

        $menu->update($validatedData);

        return response()->json($menu);
    }

    /**
     * Remove the specified menu item from storage.
     */
    public function destroy(Menu $menu)
    {
        $menu->delete();

        return response()->json(null, 204);
    }
}
