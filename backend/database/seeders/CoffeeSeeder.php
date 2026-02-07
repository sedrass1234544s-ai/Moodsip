<?php

namespace Database\Seeders;

use App\Models\Coffee;
use Illuminate\Database\Seeder;

class CoffeeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $coffees = [
            [
                'name_ar' => 'إسبريسو',
                'name_en' => 'Black coffee (espresso)',
                'image' => 'images/coffees/espresso.jpg',
            ],
            [
                'name_ar' => 'قهوة طويلة',
                'name_en' => 'Long coffee',
                'image' => 'images/coffees/long-coffee.jpg',
            ],
            [
                'name_ar' => 'فلات وايت',
                'name_en' => 'Flat White',
                'image' => 'images/coffees/flat-white.jpg',
            ],
            [
                'name_ar' => 'قهوة مثلجة',
                'name_en' => 'Iced Coffee',
                'image' => 'images/coffees/iced-coffee.jpg',
            ],
            [
                'name_ar' => 'موكا',
                'name_en' => 'Mocha',
                'image' => 'images/coffees/mocha.jpg',
            ],
            [
                'name_ar' => 'شاي أخضر',
                'name_en' => 'Green Tea',
                'image' => 'images/coffees/green-tea.jpg',
            ],
            [
                'name_ar' => 'القهوة المقطرة',
                'name_en' => 'Pour Over Coffee',
                'image' => 'images/coffees/pour-over.jpg',
            ],
            [
                'name_ar' => 'قهوة عربية',
                'name_en' => 'Arabic Coffee',
                'image' => 'images/coffees/arabic-coffee.jpg',
            ],
            [
                'name_ar' => 'لاتيه',
                'name_en' => 'Latte',
                'image' => 'images/coffees/latte.jpg',
            ],
            [
                'name_ar' => 'كابتشينو',
                'name_en' => 'Cappuccino',
                'image' => 'images/coffees/cappuccino.jpg',
            ],
        ];

        foreach ($coffees as $coffee) {
            Coffee::create($coffee);
        }
    }
}
