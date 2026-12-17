<?php

/**
 * Smoke test endpoint backend GOin (dijalankan di dalam container backend).
 * Pemakaian: php scripts/verify_api.php [base-url]
 * Default base URL: http://127.0.0.1:8001
 */

$base = $argv[1] ?? 'http://127.0.0.1:8001';

function http_json(string $method, string $url, ?array $body = null, ?string $token = null): array
{
    $header = "Content-Type: application/json\r\nAccept: application/json\r\n";
    if ($token !== null) {
        $header .= "Authorization: Bearer $token\r\n";
    }
    $opts = [
        'http' => [
            'method' => $method,
            'ignore_errors' => true,
            'header' => $header,
        ],
    ];
    if ($body !== null) {
        $opts['http']['content'] = json_encode($body);
    }
    $context = stream_context_create($opts);
    $raw = @file_get_contents($url, false, $context);
    if ($raw === false) {
        throw new RuntimeException('Gagal memanggil: '.$url);
    }
    $decoded = json_decode($raw, true);
    if (! is_array($decoded)) {
        throw new RuntimeException('Respons bukan JSON: '.substr($raw, 0, 200));
    }

    return $decoded;
}

$failures = [];
$check = function (string $label, bool $ok, string $detail = '') use (&$failures) {
    echo ($ok ? 'PASS' : 'FAIL').' | '.$label.($detail !== '' ? ' | '.$detail : '').PHP_EOL;
    if (! $ok) {
        $failures[] = $label;
    }
};

// 1) Daftar kursus
$courses = http_json('GET', "$base/api/v1/courses")['data'] ?? [];
$slugs = array_column($courses, 'slug');
$check('courses memuat java-fundamental', in_array('java-fundamental', $slugs, true));
$check('courses memuat algoritma-struktur-data', in_array('algoritma-struktur-data', $slugs, true));

// 2) Tree kedua kursus: jumlah unit & lesson
$treeOf = function (string $slug) use ($base): array {
    return http_json('GET', "$base/api/v1/courses/$slug/tree")['data'] ?? [];
};
$java = $treeOf('java-fundamental');
$dsa = $treeOf('algoritma-struktur-data');
$javaLessons = array_sum(array_map(fn ($u) => count($u['lessons'] ?? []), $java['units'] ?? []));
$dsaLessons = array_sum(array_map(fn ($u) => count($u['lessons'] ?? []), $dsa['units'] ?? []));
$check('tree java = 5 unit / 38 lesson', count($java['units'] ?? []) === 5 && $javaLessons === 38, "units=".count($java['units'] ?? [])." lessons=$javaLessons");
$check('tree dsa = 5 unit / 21 lesson', count($dsa['units'] ?? []) === 5 && $dsaLessons === 21, "units=".count($dsa['units'] ?? [])." lessons=$dsaLessons");

// 3) Detail lesson + challenges
$firstLessonId = $java['units'][0]['lessons'][0]['id'];
$lesson = http_json('GET', "$base/api/v1/lessons/$firstLessonId")['data'] ?? [];
$check("lesson $firstLessonId memuat challenge", count($lesson['challenges'] ?? []) >= 2, 'challenges='.count($lesson['challenges'] ?? []));

// 4) Progres awal
$progressRaw = http_json('GET', "$base/api/v1/progress/me");
$progress = $progressRaw['data'] ?? [];
$check('progress/me bisa diakses', array_key_exists('total_xp', $progress), 'total_xp='.($progress['total_xp'] ?? '-').' | msg='.substr((string) ($progressRaw['message'] ?? ''), 0, 160));

// 5) Payload curang harus DITOLAK oleh validasi (combo_bonus > 5, base_xp palsu)
$malicious = http_json('POST', "$base/api/v1/progress/lessons/$firstLessonId/complete", [
    'score' => 100,
    'base_xp' => 9999,
    'combo_bonus' => 9999,
    'correct_count' => 3,
    'hearts' => 4,
]);
$check('payload curang (combo 9999) ditolak server', !isset($malicious['data']));

// 5b) Submit valid dengan combo maksimum: XP harus terikat xp_reward + plafon bonus
$lessonXp = (int) ($lesson['xp_reward'] ?? 15);
$completionRaw = http_json('POST', "$base/api/v1/progress/lessons/$firstLessonId/complete", [
    'score' => 100,
    'base_xp' => 9999,
    'combo_bonus' => 5,
    'correct_count' => 3,
    'hearts' => 4,
]);
$completion = $completionRaw['data'] ?? [];
$earned = (int) ($completion['earned_xp'] ?? -1);
$earnedOk = $earned >= $lessonXp && $earned <= $lessonXp + 10;
$check('earned_xp terikat xp_reward + bonus (base_xp klien diabaikan)', $earnedOk, "xp_reward=$lessonXp earned_xp=$earned | msg=".substr((string) ($completionRaw['message'] ?? ''), 0, 160));

// 6) Progres setelah submit
$after = http_json('GET', "$base/api/v1/progress/me")['data'] ?? [];
$contains = in_array((int) $firstLessonId, array_map('intval', $after['completed_lesson_ids'] ?? []), true);
$check('lesson tercatat selesai', $contains);
$check('total_xp bertambah sesuai XP yang diberikan', ($after['total_xp'] ?? 0) >= ($completion['awarded_xp'] ?? 0), 'total_xp='.($after['total_xp'] ?? '-'));

// 6b) Submit ulang lesson yang sama tidak boleh menambah XP dobel
$totalAfterFirst = (int) ($after['total_xp'] ?? 0);
http_json('POST', "$base/api/v1/progress/lessons/$firstLessonId/complete", [
    'score' => 100,
    'combo_bonus' => 5,
    'correct_count' => 3,
    'hearts' => 5,
]);
$afterRepeat = http_json('GET', "$base/api/v1/progress/me")['data'] ?? [];
$check('submit ulang tidak menambah XP dobel', (int) ($afterRepeat['total_xp'] ?? -1) === $totalAfterFirst, 'total_xp='.($afterRepeat['total_xp'] ?? '-'));

// 7) Leaderboard terisi
$board = http_json('GET', "$base/api/v1/leaderboard")['data'] ?? [];
$check('leaderboard memiliki entri', count($board) >= 1, 'entries='.count($board));

// 8) Alur auth end-to-end: register -> me -> login -> logout
$ciEmail = 'ci_'.bin2hex(random_bytes(4)).'@goin.local';
$register = http_json('POST', "$base/api/v1/auth/register", [
    'name' => 'CI Tester',
    'email' => $ciEmail,
    'password' => 'rahasia-kuat',
    'password_confirmation' => 'rahasia-kuat',
]);
$token = $register['token'] ?? null;
$check('register menghasilkan token', is_string($token) && $token !== '');

$me = http_json('GET', "$base/api/v1/auth/me", null, $token)['user'] ?? null;
$check('auth/me mengembalikan user terautentikasi', ($me['email'] ?? '') === $ciEmail);

$login = http_json('POST', "$base/api/v1/auth/login", [
    'email' => $ciEmail,
    'password' => 'rahasia-kuat',
]);
$check('login menghasilkan token baru', is_string($login['token'] ?? null));

$logout = http_json('POST', "$base/api/v1/auth/logout", null, $login['token'] ?? '');
$check('logout berhasil', isset($logout['message']));

echo PHP_EOL;
if ($failures) {
    echo 'HASIL: '.count($failures).' pemeriksaan gagal.'.PHP_EOL;
    exit(1);
}
echo 'HASIL: semua pemeriksaan lulus.'.PHP_EOL;
