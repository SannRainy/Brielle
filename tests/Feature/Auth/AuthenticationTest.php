<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

/** @test */
it('can register a user successfully', function () {
    $response = $this->post('/register', [
        'name' => 'Afzaal',
        'email' => 'afzaal@example.com',
        'phone' => '6281234567890',
        'asal' => 'Jakarta',
        'password' => 'password123',
        'password_confirmation' => 'password123',
    ]);

    $response->assertRedirect('/client/dashboard');

    expect(User::count())->toBe(1);
    $this->assertAuthenticated();
    expect((string) auth()->id())->toBe((string) User::first()->id);
});

/** @test */
it('fails to register with invalid data', function () {
    $response = $this->from('/register')->post('/register', [
        'name' => '',
        'email' => 'not-an-email',
    ]);

    $response->assertRedirect('/register');
    $response->assertSessionHasErrors(['name', 'email', 'phone', 'asal', 'password']);
});

/** @test */
it('can login with correct credentials', function () {
    $user = User::factory()->create([
        'email' => 'login@example.com',
        'password' => Hash::make('secret123'),
        'role' => 'client',
    ]);

    $response = $this->post('/login', [
        'email' => 'login@example.com',
        'password' => 'secret123',
    ]);

    $response->assertRedirect('/client/dashboard');
    $this->assertAuthenticated();
    expect((string) auth()->id())->toBe((string) $user->id);
});

/** @test */
it('fails to login with wrong credentials', function () {
    $user = User::factory()->create([
        'email' => 'wrong@example.com',
        'password' => Hash::make('correctpass'),
    ]);

    $response = $this->from('/login')->post('/login', [
        'email' => 'wrong@example.com',
        'password' => 'wrongpass',
    ]);

    $response->assertRedirect('/login');
    $response->assertSessionHasErrors(['email' => 'Login gagal: email atau password salah']);
    $this->assertGuest();
});

/** @test */
it('can logout successfully', function () {
    $user = User::factory()->create();

    $this->actingAs($user);

    $response = $this->post('/logout');

    $response->assertRedirect(route('login'));
    $this->assertGuest();
});

/** @test */
it('can retrieve current authenticated user', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->getJson('/me');

    $response->assertStatus(200);
    $response->assertJsonFragment([
        'email' => $user->email,
        'name' => $user->name,
    ]);
});
