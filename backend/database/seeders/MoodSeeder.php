<?php

namespace Database\Seeders;

use App\Models\Mood;
use Illuminate\Database\Seeder;

class MoodSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $moods = [
            [
                'name_ar' => 'الغضب',
                'name_en' => 'Angry',
                'icon' => 'moods/icons/angry.jpg',
            ],
            [
                'name_ar' => 'القلق',
                'name_en' => 'Anxious',
                'icon' => 'moods/icons/anxious.jpg',
            ],
            [
                'name_ar' => 'الهدوء',
                'name_en' => 'Calm',
                'icon' => 'moods/icons/calm.jpg',
            ],
            [
                'name_ar' => 'الثقة',
                'name_en' => 'Confident',
                'icon' => 'moods/icons/confident.jpg',
            ],
            [
                'name_ar' => 'الإلهام',
                'name_en' => 'Creative',
                'icon' => 'moods/icons/creative.jpg',
            ],
             [
                'name_ar' => 'البدايات',
                'name_en' => 'Energetic',
                'icon' => 'moods/icons/energetic.jpg',
            ],
            [
                'name_ar' => 'التركيز',
                'name_en' => 'Focused',
                'icon' => 'moods/icons/focus.jpg',
            ],
            [
                'name_ar' => 'السعادة',
                'name_en' => 'Happy',
                'icon' => 'moods/icons/happy.jpg',
            ],
            [
                'name_ar' => 'التأمل',
                'name_en' => 'Reflective',
                'icon' => 'moods/icons/reflective.jpg',
            ],
            [
                'name_ar' => 'الاسترخاء',
                'name_en' => 'Relaxed',
                'icon' => 'moods/icons/relax.jpg',
            ]
        ];

        foreach ($moods as $mood) {
            Mood::create($mood);
        }
    }
}
