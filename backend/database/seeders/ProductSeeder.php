<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run()
    {
        $products = [
            [
                'title' => 'Customs of Women Floral Dress',
                'price' => 12.99,
                'original_price' => 25.00,
                'rating' => 4.8,
                'reviews' => 2100,
                'image' => 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600'],
                'discount' => '-48%',
                'is_flash_sale' => true,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Rib-Knit Top',
                'price' => 5.49,
                'original_price' => 9.00,
                'rating' => 4.6,
                'reviews' => 950,
                'image' => 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=600'],
                'discount' => '-39%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Wide Leg Jeans',
                'price' => 18.99,
                'original_price' => 28.99,
                'rating' => 4.9,
                'reviews' => 5320,
                'image' => 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600'],
                'discount' => '-35%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Button Skirt',
                'price' => 9.99,
                'original_price' => 15.00,
                'rating' => 4.7,
                'reviews' => 120,
                'image' => 'https://images.unsplash.com/photo-1582142388030-4669bf3c3e9a?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1582142388030-4669bf3c3e9a?q=80&w=600'],
                'discount' => '-33%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Men Graphic Tee',
                'price' => 14.00,
                'original_price' => 22.00,
                'rating' => 4.5,
                'reviews' => 300,
                'image' => 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600'],
                'discount' => '-25%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Knit Cardigan',
                'price' => 22.49,
                'original_price' => 35.00,
                'rating' => 4.9,
                'reviews' => 800,
                'image' => 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1620799140408-ed5341cd2431?q=80&w=600'],
                'discount' => '-36%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Gold Hoops',
                'price' => 4.50,
                'original_price' => 8.00,
                'rating' => 4.4,
                'reviews' => 1500,
                'image' => 'https://images.unsplash.com/photo-1630019852942-f89202989a51?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1630019852942-f89202989a51?q=80&w=600'],
                'discount' => '-44%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Men Leather Bag',
                'price' => 29.99,
                'original_price' => 50.00,
                'rating' => 4.8,
                'reviews' => 420,
                'image' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600'],
                'discount' => '-40%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Strappy Heels',
                'price' => 34.00,
                'original_price' => 45.00,
                'rating' => 4.7,
                'reviews' => 320,
                'image' => 'https://images.unsplash.com/photo-1569388330292-79cc1ec67270?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1569388330292-79cc1ec67270?q=80&w=600'],
                'discount' => '-20%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Men Sunglasses',
                'price' => 8.99,
                'original_price' => 15.00,
                'rating' => 4.6,
                'reviews' => 210,
                'image' => 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600'],
                'discount' => '-40%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Slip Dress',
                'price' => 19.99,
                'original_price' => 30.00,
                'rating' => 5.0,
                'reviews' => 120,
                'image' => 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600'],
                'discount' => '-33%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Crop Top',
                'price' => 11.50,
                'original_price' => 18.00,
                'rating' => 4.3,
                'reviews' => 500,
                'image' => 'https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=600'],
                'discount' => '-36%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Men Slim Fit Suit',
                'price' => 150.00,
                'original_price' => 200.00,
                'rating' => 4.8,
                'reviews' => 50,
                'image' => 'https://images.unsplash.com/photo-1594938298603-c8148c47e356?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1594938298603-c8148c47e356?q=80&w=600'],
                'discount' => '-25%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Women Evening Gown',
                'price' => 120.00,
                'original_price' => 180.00,
                'rating' => 4.9,
                'reviews' => 80,
                'image' => 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=600'],
                'discount' => '-33%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ],
            [
                'title' => 'Customs of Men Casual Blazer',
                'price' => 85.00,
                'original_price' => 120.00,
                'rating' => 4.5,
                'reviews' => 150,
                'image' => 'https://images.unsplash.com/photo-1507679799987-bf782eecd1cd?q=80&w=600&auto=format&fit=crop',
                'images' => ['https://images.unsplash.com/photo-1507679799987-bf782eecd1cd?q=80&w=600'],
                'discount' => '-29%',
                'is_flash_sale' => false,
                'is_reserved' => false
            ]
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
