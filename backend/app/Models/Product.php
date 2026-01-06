<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $guarded = [];

    protected $casts = [
        'images' => 'array',
        'is_flash_sale' => 'boolean',
        'is_reserved' => 'boolean',
    ];
}
