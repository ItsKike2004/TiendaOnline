<?php

namespace App\Http\Controllers;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
class LoginController extends Controller
{
    public function index()
    {
        return inertia('User/Login');
    }
    public function authenticator(Request $request){
        $validated = $request->validate([
            'email' => ['required','string'],
            'password' => ['required','string']
        ]);
        $user = User::where('email',$validated['email'])->first();
        if (!$user || !Hash::check($validated['password'], $user->password)) {
            return response()->json([
                'message' => 'Email or password is incorrect.'
            ], 401); 
        }
    
      
        Auth::login($user);
    
        return response()->json([
            'message' => 'Login successful',
            'user' => $user
        ]);

    }

   
}
