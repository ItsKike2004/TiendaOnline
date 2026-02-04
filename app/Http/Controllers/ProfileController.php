<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileUpdateRequest;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function profileIndex(){
        $user = Auth::user(); 
       
        return Inertia('User/Perfil',['user' => $user]);
    }

    public function profileEdit(Request $request){
        $validated = $request->validate([
            'name' => ['string','required'],
            'email' => ['string','required'],
            'profile_image' => ['nullable', 'image', 'max:2048']
        ]);
        $user = auth()->user(); 
         $imagePath = null;
        if ($request->hasFile('profile_image')) {
            $imagePath = $request->file('profile_image')->store('profile_images', 'public'); 
        }

        $user->name = $validated['name'];
        $user->email = $validated['email'];
        $user->profile_image = $imagePath;
        $user->save();
        return response()->json(['message' => 'Perfil actualizado correctamente']);

    }
    
}
