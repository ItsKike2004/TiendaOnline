<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
class RegisterController extends Controller
{
    public function index(){
        return inertia('User/Register');
    }

    public function sendForm(Request $request){
        $validated = $request->validate([
            'Name' => ['required', 'string'],
            'Email' => ['required', 'string', 'email', 'unique:users,email'],
            'Password' => ['required', 'string'],
            'image' => ['nullable', 'image', 'max:2048'], 
        ]);

    
        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('profile_images', 'public'); 
        }

        
        $user = User::create([
            'name' => $validated['Name'],
            'email' => $validated['Email'],
            'password' => $validated['Password'],
            'profile_image' => $imagePath, 
        ]);
    
        return response()->json(['message' => 'User registered successfully']);
    }
}
