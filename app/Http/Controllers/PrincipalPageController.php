<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Cart;
use App\Models\Game;
class PrincipalPageController extends Controller
{
    public function index(){
        $totalQuantity = Cart::sum('price');
        $cart = Cart::with('games')->get()->map(function($cart) {
            return [
                'id' =>$cart->id,
                'price' => $cart->price,
                'game_name' => optional($cart->games)->name,
                'game_image' =>optional($cart->games)->game_image,
            ];
        });
        
    
    
        return inertia('PrincipalPage', ['cart' => $cart,'totalQuantity' => $totalQuantity]);
    }
    
}
