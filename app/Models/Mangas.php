<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mangas extends Model
{
    protected $table = "mangas";

    protected $fillable = [
        'name',
        'description',
        'price',
        'editorial_id',
        'manga_image',
        'volumes'
    ];
    // En el modelo Mangas.php
    public function editorial()
    {
        return $this->belongsTo(Editorial::class);
    }

}
