<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Challenge extends Model
{
    use HasFactory;

    protected $fillable = [
        'lesson_id',
        'type',
        'prompt',
        'code_snippet',
        'options_json',
        'correct_answer',
        'explanation',
        'order_index',
    ];

    protected function casts(): array
    {
        return [
            'options_json' => 'array',
            'correct_answer' => 'array',
        ];
    }

    public function lesson(): BelongsTo
    {
        return $this->belongsTo(Lesson::class);
    }
}
