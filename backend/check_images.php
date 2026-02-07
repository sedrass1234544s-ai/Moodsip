<?php

require_once 'vendor/autoload.php';

$app = require_once 'bootstrap/app.php';
$app->make(\Illuminate\Contracts\Console\Kernel::class)->bootstrap();

$books = App\Models\Book::all(['id', 'name_en', 'image']);
echo "Remaining books and their image paths:" . PHP_EOL;
$missingImages = [];

foreach($books as $book) {
    $imagePath = $book->attributes['image'] ?? 'null';
    echo "- " . $book->name_en . ": " . $imagePath . PHP_EOL;
    
    if($imagePath && $imagePath !== 'null') {
        $fullPath = 'public/storage/' . $imagePath;
        if(!file_exists($fullPath)) {
            $missingImages[] = $book->name_en;
        }
    } else {
        $missingImages[] = $book->name_en;
    }
}

echo PHP_EOL . "Books without media files in public folder:" . PHP_EOL;
foreach($missingImages as $bookName) {
    echo "- " . $bookName . PHP_EOL;
}