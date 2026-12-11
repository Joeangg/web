<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Lesson;
use Illuminate\Http\JsonResponse;

class LessonController
{
    public function show(int $id): JsonResponse
    {
        $lesson = Lesson::query()
            ->with([
                'unit:id,course_id,title',
                'challenges' => fn ($q) => $q->orderBy('order_index')->select([
                    'id',
                    'lesson_id',
                    'type',
                    'prompt',
                    'code_snippet',
                    'options_json',
                    'correct_answer',
                    'explanation',
                    'order_index',
                ]),
            ])
            ->findOrFail($id);

        return response()->json([
            'data' => $lesson,
        ]);
    }
}
