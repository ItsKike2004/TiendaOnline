<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Console;
use App\Models\Game;
use App\Models\Cart;
use App\Models\Console_Games;
class ProductController extends Controller
{
    public function index(Request $request)
{
    $console2 = $request->query('console'); // <-- Añade esta línea arriba

    // Si el parámetro 'console' es 'All', obtiene todos los juegos
    if ($console2 === 'All') {
        $games = Game::all();
    } else {
        // Si el parámetro 'console' tiene un valor, obtiene los juegos de esa consola
        $consoleID = Console::where('name', 'like', "%{$console2}%")->pluck('id');
        
        // Obtiene los 'game_id' correspondientes a esa consola
        $gamesID = Console_Games::whereIn('console_id', $consoleID)->pluck('game_id');
        
        // Obtiene los juegos filtrados por esos 'game_id'
        $games = Game::whereIn('id', $gamesID)->get();
    }
    $totalQuantity = Cart::sum('price');
        $cart = Cart::with('games')->get()->map(function($cart) {
            return [
                'id' =>$cart->id,
                'price' => $cart->price,
                'game_name' => optional($cart->games)->name,
                'game_image' =>optional($cart->games)->game_image,
            ];
        });

    return inertia('Products', ['games' => $games, 'console2' => $console2,'cart' => $cart,'totalQuantity' => $totalQuantity]);
}
public function cartProcess(Request $request){
    $validated = $request->validate([
        'price' => ['numeric','required'],
        'Game' => ['boolean','required'],
        'Manga' => ['boolean','required'],
        'user_id' => ['integer','required'],
        'game_id' => ['integer','required'],
        'manga_id' => ['integer','nullable']
    ]);

    $cart = Cart::create([
        'price' => $validated['price'],
        'Game' => $validated['Game'],
        'Manga' => $validated['Manga'],
        'user_id' => $validated['user_id'],
        'game_id' => $validated['game_id'],
        'manga_id' => $validated['manga_id']
    ]);
 
    

}

public function cartDelete($id){
    $cart = Cart::findOrFail($id);
    $cart->delete();

}
}
