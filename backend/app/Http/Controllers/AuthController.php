<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required', // Removed |email to allow 'admin' username
            'password' => 'required',
            'role' => 'nullable|string|in:admin,user'
        ]);

        // Legacy/Hardcoded Admin Support
        if (($request->email === 'admin' || $request->email === 'admin@example.com') && $request->password === 'admin') {
            $user = User::firstOrCreate(
                ['email' => 'admin@example.com'],
                ['name' => 'Admin', 'password' => Hash::make('admin'), 'is_admin' => true]
            );

            // Ensure is_admin is true
            if (!$user->is_admin) {
                $user->is_admin = true;
                $user->save();
            }

            return response()->json([
                'token' => $user->createToken('admin-token')->plainTextToken,
                'user' => ['username' => 'admin', 'email' => 'admin@example.com', 'is_admin' => 1]
            ]);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Invalid credentials.'],
            ]);
        }

        // Enforce Role Check
        if ($request->role === 'admin' && !$user->is_admin) {
            throw ValidationException::withMessages([
                'email' => ['Access denied. Admins only.'],
            ]);
        }

        if ($request->role === 'user' && $user->is_admin) {
            throw ValidationException::withMessages([
                'email' => ['Admins must use the Admin Login portal.'],
            ]);
        }

        return response()->json([
            'token' => $user->createToken('auth-token')->plainTextToken,
            'user' => [
                'username' => $user->name,
                'email' => $user->email,
                'is_admin' => $user->is_admin
            ]
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out']);
    }

    public function user(Request $request)
    {
        return $request->user();
    }

    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:6'
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'is_admin' => false
        ]);

        return response()->json([
            'token' => $user->createToken('auth-token')->plainTextToken,
            'user' => [
                'username' => $user->name,
                'email' => $user->email,
                'is_admin' => $user->is_admin
            ]
        ]);
    }
}
