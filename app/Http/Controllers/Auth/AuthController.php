<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Enums\UserRole;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // POST /register
    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|unique:users,email',
            'phone' => 'required|string|regex:/^628[0-9]{8,15}$/',
            'asal' => 'required|string|max:255',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'asal' => $validated['asal'],
            'password' => Hash::make($validated['password']),
            'role' => UserRole::Client, // Pastikan enum UserRole ada dengan case 'User'
        ]);
        Auth::login($user);

        return redirect()->to('/client/dashboard');
    }

    // POST /login
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string'
        ]);

        if (!Auth::attempt($credentials)) {
            return back()->withErrors([
                'email' => 'Login gagal: email atau password salah',
            ]);
        }

        $role = Auth::user()->role instanceof \App\Enums\UserRole
            ? Auth::user()->role->value
            : Auth::user()->role;

        $redirectMap = [
            'admin' => '/admin/dashboard',
            'developer' => '/developer/dashboard',
            'client' => '/client/dashboard',
        ];

        return redirect()->to($redirectMap[$role] ?? '/dashboard');
    }

    // POST /logout
    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }

    // GET /demo/{role}
    public function demoLogin(Request $request, string $role)
    {
        if (!config('app.demo_mode', false)) {
            abort(404);
        }

        $roleMap = [
            'admin' => ['enum' => UserRole::Admin, 'email' => 'admin@example.com', 'name' => 'Admin Demo', 'phone' => '6285755836281'],
            'developer' => ['enum' => UserRole::Developer, 'email' => 'dev@example.com', 'name' => 'Developer Demo', 'phone' => '6285755836281'],
            'client' => ['enum' => UserRole::Client, 'email' => 'client@example.com', 'name' => 'Client Demo', 'phone' => '6287740174975'],
        ];

        $normalized = strtolower($role);
        if (!isset($roleMap[$normalized])) {
            abort(404);
        }

        $meta = $roleMap[$normalized];
        $user = User::where('email', $meta['email'])->first()
            ?? User::where('role', $meta['enum']->value)->first();

        if (!$user) {
            $user = User::create([
                'id' => (string) Str::uuid(),
                'name' => $meta['name'],
                'email' => $meta['email'],
                'password' => Hash::make('password'),
                'role' => $meta['enum'],
                'phone' => $meta['phone'],
                'asal' => 'Jakarta',
            ]);
        }

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->to("/{$normalized}/dashboard");
    }

    // GET /me
    public function me()
    {
        return response()->json([
            'user' => Auth::user()
        ]);
    }
}
