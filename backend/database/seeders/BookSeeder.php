<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Seeder;

class BookSeeder extends Seeder
{
    /**
     * Run the database seeds.
     * 10-10-10 Mapping: 10 Coffees, 10 Moods, 10 Books
     */
    public function run(): void
    {
        $books = [
            [
                'name_ar' => 'فن اللامبالاة',
                'name_en' => 'The Subtle Art of Not Giving a F*ck',
                'author' => 'Mark Manson',
                'book_link' => 'https://share.google/Ou0dV87ftJpjNpHcK',
                'image' => 'images/books/subtle-art.jpg',
                'quote_ar' => 'لا تحاول أن تكون إيجابياً طوال الوقت، بل تعلم كيف تتعامل مع السلبية بذكاء.',
                'quote_en' => 'Don\'t try to be positive all the time, learn how to deal with negativity intelligently.',
            ],
            [
                'name_ar' => 'العادات السبع للناس الأكثر فعالية',
                'name_en' => 'The 7 Habits of Highly Effective People',
                'author' => 'Stephen Covey',
                'book_link' => 'https://share.google/uFAkHUEvunTtv67C6',
                'image' => 'images/books/7-habits.jpg',
                'quote_ar' => 'ابدأ والنهاية في ذهنك.',
                'quote_en' => 'Begin with the end in mind.',
            ],
            [
                'name_ar' => 'الرواقي اليومي',
                'name_en' => 'Daily Stoic',
                'author' => 'Ryan Holiday',
                'book_link' => 'https://share.google/UuhOaNOCdvVp4JuUV',
                'image' => 'images/books/daily-stoic.jpg',
                'quote_ar' => 'لا تطلب أن تكون الأحداث كما تريد، بل اقبلها كما تأتي.',
                'quote_en' => 'Don\'t demand that events happen as you wish, but accept them as they come.',
            ],
[
                'name_ar' => 'نادي الخامسة صباحاً',
                'name_en' => 'The 5 AM Club',
                'author' => 'Robin Sharma',
                'book_link' => 'https://share.google/ntJZs4PVvTyX16q1z',
                'image' => 'images/books/5am-club.jpg',
                'quote_ar' => 'النصر يُحسم في الساعات الأولى من الصباح. ابدأ يومك بينما العالم نائم، وستجد نفسك تسبق الجميع بخطوات.',
                'quote_en' => 'Victory is decided in the early hours of the morning. Start your day while the world sleeps, and you will find yourself steps ahead of everyone.',
            ],
            [
                'name_ar' => 'السعادة الحقيقية',
                'name_en' => 'Authentic Happiness',
                'author' => 'Martin Seligman',
                'book_link' => 'https://share.google/SHivPerkJ52wRjHhK',
                'image' => 'images/books/authentic-happiness.jpg',
                'quote_ar' => 'السعادة الحقيقية تأتي من استخدام نقاط قوتك في خدمة شيء أكبر منك.',
                'quote_en' => 'Authentic happiness comes from using your strengths in the service of something larger than yourself.',
            ],
[
                'name_ar' => 'أولاً، نجعل الوحش جميلاً',
                'name_en' => 'First, we make the beast beautiful',
                'author' => 'Sarah Wilson',
                'book_link' => 'https://example.com/beast-beautiful',
                'image' => 'images/books/beast-beautiful.jpg',
                'quote_ar' => 'القلق ليس عيباً يجب إصلاحه، بل هو رفيق درب يمكننا أن نتعلم كيف نجعله جميلاً ونتعايش معه بسلام.',
                'quote_en' => 'Anxiety is not a flaw to be fixed, but a companion we can learn to make beautiful and live with in peace.',
            ],
            [
                'name_ar' => 'الذكاء العاطفي',
                'name_en' => 'Emotional Intelligence',
                'author' => 'Daniel Goleman',
                'book_link' => 'https://share.google/9NDPVapnPawe8mR2n',
                'image' => 'images/books/emotional-intelligence.jpg',
                'quote_ar' => 'الذكاء العاطفي هو القدرة على التعرف على مشاعرنا ومشاعر الآخرين وإدارتها بحكمة.',
                'quote_en' => 'Emotional intelligence is the ability to recognize and manage our emotions and the emotions of others wisely.',
            ],
            [
                'name_ar' => 'قوة التفكير الإيجابي',
                'name_en' => 'The Power of Positive Thinking',
                'author' => 'Norman Vincent Peale',
                'book_link' => 'https://share.google/4oeNJYxC0hvy8evkl',
                'image' => 'images/books/positive-thinking.jpg',
                'quote_ar' => 'غيّر أفكارك وستغير عالمك.',
                'quote_en' => 'Change your thoughts and you change your world.',
            ],
            [
                'name_ar' => 'السحر الكبير',
                'name_en' => 'Big Magic',
                'author' => 'Elizabeth Gilbert',
                'book_link' => 'https://share.google/2ZPFsArQDuUYsboKe',
                'image' => 'images/books/big-magic.jpg',
                'quote_ar' => 'الكون يخبئ بداخلك كنوزاً غريبة، وينتظر منك أن تكتشفها. الإبداع هو الشجاعة لملاحقة تلك الكنوز.',
                'quote_en' => 'The universe hides strange treasures within you and waits for you to discover them. Creativity is the courage to chase those treasures.',
            ],
            [
                'name_ar' => 'اسرق مثل فنان',
                'name_en' => 'Steal Like an Artist',
                'author' => 'Austin Kleon',
                'book_link' => 'https://share.google/ABYPIRKMyfd6TENcl',
                'image' => 'images/books/steal-like-artist.jpg',
                'quote_ar' => 'لا شيء أصلي، كل عمل إبداعي يُبنى على ما سبقه.',
                'quote_en' => 'Nothing is original, every creative work builds on what came before.',
            ]
        ];

        foreach ($books as $book) {
            Book::create($book);
        }
    }
}
