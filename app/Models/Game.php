<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Game extends Model
{
    protected $table = "games";
    protected $fillable = [
        'name',
        'description',
        'price',
        'developer_id',
        'genre_id',
        'game_image',
        'recommended'
    ];
    public function developer()
    {
        return $this->belongsTo(Developer::class);
    }

    public function genre()
    {
        return $this->belongsTo(Genre::class);
    }

    // Si usas consolas como relación muchos a muchos
    public function consoles()
    {
        return $this->belongsToMany(Console::class);
    }
}
