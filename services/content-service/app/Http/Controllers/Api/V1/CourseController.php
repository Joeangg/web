<?php

namespace App\Http\Controllers\Api\V1;

use App\Models\Course;
use Illuminate\Http\JsonResponse;

class CourseController
{
    public function index(): JsonResponse
    {
        $courses = Course::query()
            ->orderBy('order_index')
            ->get(['id', 'slug', 'title', 'description', 'icon', 'order_index']);

        return response()->json([
            'data' => $courses,
        ]);
    }

    public function tree(string $slug): JsonResponse
    {
        $course = Course::query()
            ->where('slug', $slug)
            ->with([
                'units' => fn ($q) => $q->orderBy('order_index')->select('id', 'course_id', 'title', 'order_index'),
                'units.lessons' => fn ($q) => $q->orderBy('order_index')->select('id', 'unit_id', 'title', 'xp_reward', 'order_index'),
            ])
            ->firstOrFail(['id', 'slug', 'title', 'description', 'icon', 'order_index']);

        return response()->json([
            'data' => $course,
        ]);
    }
}
