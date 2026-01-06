<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    public function index()
    {
        return Product::all();
    }

    public function show($id)
    {
        return Product::findOrFail($id);
    }

    public function reserve(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        // Toggle reservation or set based on input
        $newState = $request->input('is_reserved', !$product->is_reserved);

        $product->update(['is_reserved' => $newState]);

        return response()->json([
            'success' => true,
            'product' => $product
        ]);
    }
}
