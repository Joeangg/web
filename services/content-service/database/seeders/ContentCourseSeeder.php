<?php

namespace Database\Seeders;

use App\Models\Challenge;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\Unit;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;

/**
 * Seeder generik seluruh kursus dari SATU sumber konten:
 * database/seeders/content/courses.json (salinan dari content/courses.json
 * di root repo, dikelola scripts/generate-content.mjs).
 */
class ContentCourseSeeder extends Seeder
{
    public function run(): void
    {
        $path = __DIR__.'/content/courses.json';
        if (! File::exists($path)) {
            throw new \RuntimeException('Konten seeder tidak ditemukan: '.$path);
        }

        $courses = json_decode(File::get($path), true)['courses'] ?? [];
        if ($courses === []) {
            throw new \RuntimeException('courses.json kosong atau formatnya salah.');
        }

        // Bersihkan kursus legacy bila masih ada.
        Course::where('slug', 'html-dasar')->delete();

        foreach ($courses as $courseData) {
            $course = Course::updateOrCreate(
                ['slug' => $courseData['slug']],
                [
                    'title' => $courseData['title'],
                    'description' => $courseData['description'],
                    'icon' => $courseData['icon'],
                    'order_index' => $courseData['order_index'],
                ]
            );

            // Tulis ulang struktur unit/lesson dari nol agar urutan selalu konsisten.
            Unit::where('course_id', $course->id)->delete();

            foreach ($courseData['units'] as $unitIdx => $unitData) {
                $unit = Unit::updateOrCreate(
                    ['course_id' => $course->id, 'order_index' => $unitData['order_index'] ?? $unitIdx + 1],
                    ['title' => $unitData['title']]
                );

                foreach ($unitData['lessons'] as $lessonIdx => $lessonData) {
                    $lesson = Lesson::updateOrCreate(
                        ['unit_id' => $unit->id, 'order_index' => $lessonData['order_index'] ?? $lessonIdx + 1],
                        [
                            'title' => $lessonData['title'],
                            'summary_md' => $lessonData['summary_md'],
                            'code_example' => $lessonData['code_example'],
                            'xp_reward' => $lessonData['xp_reward'],
                        ]
                    );

                    foreach ($lessonData['challenges'] as $challengeIdx => $challengeData) {
                        Challenge::updateOrCreate(
                            [
                                'lesson_id' => $lesson->id,
                                'order_index' => $challengeData['order_index'] ?? $challengeIdx + 1,
                            ],
                            [
                                'type' => $challengeData['type'],
                                'prompt' => $challengeData['prompt'],
                                'code_snippet' => $challengeData['code_snippet'],
                                'options_json' => $challengeData['options_json'],
                                'correct_answer' => $challengeData['correct_answer'],
                                'explanation' => $challengeData['explanation'],
                            ]
                        );
                    }
                }
            }
        }
    }
}
