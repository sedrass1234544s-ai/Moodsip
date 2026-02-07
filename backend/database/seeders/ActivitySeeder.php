<?php

namespace Database\Seeders;

use App\Models\Activity;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class ActivitySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // خطوة أمان: مسح البيانات القديمة لتجنب تكرار الأنشطة في كل مرة تنفذين فيها الأمر
        DB::table('activities')->delete();

        $activities = [
            [
                'name_ar' => 'قراءة كتاب',
                'name_en' => 'Reading a Book',
                'icon' => 'activities/reading.jpg', // تم تعديله لاسم بسيط
            ],
            [
                'name_ar' => 'المشي في الطبيعة',
                'name_en' => 'Walking in Nature',
                'icon' => 'activities/walking.jpg',
            ],
            [
                'name_ar' => 'الاستماع للموسيقى',
                'name_en' => 'Listening to Music',
                'icon' => 'activities/music.jpg',
            ],
            [
                'name_ar' => 'التأمل',
                'name_en' => 'Meditation',
                'icon' => 'activities/meditation.jpg',
            ],
            [
                'name_ar' => 'ممارسة الرياضة',
                'name_en' => 'Exercise',
                'icon' => 'activities/exercise.jpg',
            ],
            [
                'name_ar' => 'كتابة اليوميات',
                'name_en' => 'Journaling',
                'icon' => 'activities/journaling.jpg',
            ],
            [
                'name_ar' => 'الرسم',
                'name_en' => 'Drawing',
                'icon' => 'activities/drawing.jpg',
            ],
            [
                'name_ar' => 'الطبخ',
                'name_en' => 'Cooking',
                'icon' => 'activities/cooking.jpg',
            ],
        ];

        foreach ($activities as $activity) {
            Activity::create($activity);
        }
    }
}