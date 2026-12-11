<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('challenges', function (Blueprint $table) {
            $table->id();
            $table->foreignId('lesson_id')->constrained('lessons')->cascadeOnDelete();
            $table->enum('type', [
                'MULTIPLE_CHOICE',
                'FILL_BLANK',
                'ORDER_BLOCKS',
                'PREDICT_OUTPUT',
            ]);
            $table->text('prompt');
            $table->text('code_snippet')->nullable();
            $table->json('options_json');
            $table->json('correct_answer');
            $table->text('explanation')->nullable();
            $table->integer('order_index')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('challenges');
    }
};
