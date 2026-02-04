<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Game;
class Cart extends Model
{
    protected $table = 'cart';
    protected $fillable = [
        'price',
        'Game',
        'Manga',
        'user_id',
        'game_id',
        'manga_id'
    ];

    // Cart.php
public function games()
{
    return $this->belongsTo(Game::class, 'game_id');
}

}
