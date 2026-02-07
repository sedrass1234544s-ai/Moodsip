<?php

namespace Database\Seeders;

use App\Models\Activity;
use App\Models\Book;
use App\Models\Coffee;
use App\Models\Mood;
use App\Models\Suggestion;
use Illuminate\Database\Seeder;

class SuggestionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     * Implements the 10-10-10 mapping: 10 Coffees -> 10 Moods -> 10 Books
     */
  public function run(): void
{
    // جلب جميع الأنشطة المتاحة في مصفوفة
    $allActivities = Activity::all();

    $mappings = [
        ['coffee' => 'Black coffee (espresso)', 'mood' => 'Angry', 'book' => 'The Subtle Art of Not Giving a F*ck', 'activity' => 'Exercise'],
        ['coffee' => 'Long coffee', 'mood' => 'Focused', 'book' => 'The 7 Habits of Highly Effective People', 'activity' => 'Journaling'],
        ['coffee' => 'Flat White', 'mood' => 'Calm', 'book' => 'Daily Stoic', 'activity' => 'Meditation'],
        ['coffee' => 'Iced Coffee', 'mood' => 'Energetic', 'book' => 'The 5 AM Club', 'activity' => 'Walking in Nature'],
        ['coffee' => 'Mocha', 'mood' => 'Happy', 'book' => 'Authentic Happiness', 'activity' => 'Drawing'],
        ['coffee' => 'Green Tea', 'mood' => 'Anxious', 'book' => 'First, we make the beast beautiful', 'activity' => 'Listening to Music'],
        ['coffee' => 'Pour Over Coffee', 'mood' => 'Reflective', 'book' => 'Emotional Intelligence', 'activity' => 'Reading a Book'],
        ['coffee' => 'Arabic Coffee', 'mood' => 'Confident', 'book' => 'The Power of Positive Thinking', 'activity' => 'Cooking'],
        ['coffee' => 'Latte', 'mood' => 'Relaxed', 'book' => 'Big Magic', 'activity' => 'Drawing'],
        ['coffee' => 'Cappuccino', 'mood' => 'Creative', 'book' => 'Steal Like an Artist', 'activity' => 'Drawing']
    ];

    foreach ($mappings as $mapping) {
        $coffee = Coffee::where('name_en', $mapping['coffee'])->first();
        $mood = Mood::where('name_en', $mapping['mood'])->first();
        $book = Book::where('name_en', $mapping['book'])->first();
        // جلب النشاط بناءً على الاسم المذكور في المصفوفة
        $activity = Activity::where('name_en', $mapping['activity'])->first();
        
        if ($coffee && $mood && $book) {
            Suggestion::create([
                'coffe_id' => $coffee->id,
                'mood_id' => $mood->id,
                'book_id' => $book->id,
                'activity_id' => $activity ? $activity->id : null, // ربط النشاط الحقيقي هنا
                'icon' => null
            ]);
        }
    }
}
}