<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Developer;
use App\Models\Genre;
use App\Models\Game;
use App\Models\Console;
use App\Models\Console_games;
use App\Models\Editorial;
use App\Models\Mangas;
use App\Models\Cart;
class DashboardController extends Controller
{
    public function index(){
        $developers = Developer::all();
        $genre = Genre::all();
        $game = Game::paginate(10);
        $gameAll = Game::all()->count();
        $mangaAll = Mangas::all()->count();

        $consoles = Console::all();
        $editorial = Editorial::all();
        $mangas = Mangas::paginate(10);
        

        return inertia('Dashboard/Principal',[
            'developers'=>$developers,
            'genre' => $genre,
            'game' => $game,
            'consoles' => $consoles,
            'editorial' => $editorial,
            'mangas' => $mangas,
            'gameAll' =>$gameAll,
            'mangaAll' =>$mangaAll,
            
        ]);
    }
    public function gamesPost(Request $request){
        $validated = $request->validate([
            'nameG' => ['required','string'],
            'description' => ['required','string','max:255'],
            'price' => ['required','integer'],
            'developerG' => ['required','integer'],
            'genre' => ['required','integer'],
            'imageG' => ['required','image','max:2048'],
            'console' => ['array']
        ]);
        
        
        $imagePath = null;
        if ($request->hasFile('imageG')) {
            $imagePath = $request->file('imageG')->store('game_image', 'public'); // guarda en storage/app/public/profile_images
        }
        $game = Game::create([
            'name' => $validated['nameG'],
            'description' => $validated['description'],
            'price' => $validated['price'],
            'developer_id' => $validated['developerG'],
            'genre_id' => $validated['genre'],
            'game_image' => $imagePath
        ]);
        

        foreach ($validated['console'] as $consoleId) {
            
    \App\Models\Console_Games::create([
        'game_id' => $game->id,
        'console_id' => $consoleId,
    ]);
    
}
        

       
    }
    public function gamesEdit($id){
        $game = Game::findOrFail($id);
        $developers = Developer::all();
        $genre = genre::all();
        return Inertia('Dashboard/Sections/EditGames',['game' => $game,'genre' =>$genre,'developers' => $developers]);
    }
    public function gamesDrop($id){
        $game = Game::findOrFail($id);
        $game_console =  \App\Models\Console_Games::where('game_id',$id);
        $game->delete();
    }

    public function mangaPost(Request $request){
        $validated = $request->validate([
            'nameM' => ['required', 'string'],
            'descriptionM' => ['required','string','max:255'],
            'priceM' => ['required','integer'],
            'editorial' => ['required','integer'],
            'imageM' => ['required','image','max:2048'],
            'volumesM' => ['required','integer']
        ]);
        $imagePath = null;
        if ($request->hasFile('imageM')) {
            $imagePath = $request->file('imageM')->store('manga_image', 'public'); // guarda en storage/app/public/profile_images
        }

        $mangas = Mangas::create([
            'name' => $validated['nameM'],
            'description' => $validated['descriptionM'],
            'price' => $validated['priceM'],
            'editorial_id' => $validated['editorial'],
            'manga_image' => $imagePath,
            'volumes' => $validated['volumesM']
        ]);
    }
    public function mangasDrop($id){
        $mangas = Mangas::findOrFail($id);
        $mangas->delete();
    }
    public function mangasEdit($id){
        $mangas = Mangas::with('editorial')->findOrFail($id);

       return Inertia('Dashboard/Sections/EditManga',['mangas' => $mangas]);
    }
    public function gamesDropAll(){
         \DB::table('console_game')->delete();

    // Luego elimina los juegos
    Game::query()->delete();
    }
    public function update(Request $request,$id)
{
    
    $validated = $request->validate([
        'name' => 'required|string',
        'description' => 'required|string',
        'price' => 'required|numeric',
        'developer_id' => 'required|integer',
        'genre_id' => 'required|integer',
        'recommended' => 'required|in:true,false,1,0,true,false',
    ]);
   
   $game = Game::findOrFail($id);
    $game->update($validated);

   return redirect()->route('Dashboard/Sections/EditGames', ['id' => $game->id])->with('success', 'Game updated successfully!');

}
  
}
