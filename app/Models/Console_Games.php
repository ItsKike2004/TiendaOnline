<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Console_Games extends Model
{
    protected $table = 'console_game';
    protected $fillable = [
        'game_id',
        'console_id'
    ];
}
