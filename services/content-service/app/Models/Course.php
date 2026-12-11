<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'title',
        'description',
        'icon',
        'order_index',
    ];

    public function units(): HasMany
    {
        return $this->hasMany(Unit::class)->orderBy('order_index');
    }
}
