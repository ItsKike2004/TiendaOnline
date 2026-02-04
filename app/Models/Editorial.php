<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Editorial extends Model
{
    protected $table = "editorial";

    protected $fillable = [
        'name',
        'address'
    ];
}
