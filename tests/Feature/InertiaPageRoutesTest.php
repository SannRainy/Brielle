<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

test('landing page is publicly accessible', function () {
    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('landing'));
});

function userWithRole(string $role): User
{
    return User::factory()->create([
        'role' => $role,
        'phone' => '08123456789',
        'asal' => 'Jakarta',
    ]);
}

test('dashboard redirects users to their role workspace', function (string $role, string $destination) {
    $this->actingAs(userWithRole($role))
        ->get(route('dashboard'))
        ->assertRedirect($destination);
})->with([
    ['admin', '/admin/dashboard'],
    ['developer', '/developer/dashboard'],
    ['client', '/client/dashboard'],
]);

test('admin project create renders the project form page', function () {
    $admin = userWithRole('admin');
    $client = userWithRole('client');

    $this->actingAs($admin)
        ->get(route('project.create'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/project-form')
            ->has('clients', 1)
            ->where('clients.0.id', (string) $client->id));
});

test('admin user edit renders the edit page with complete profile data', function () {
    $admin = userWithRole('admin');
    $client = userWithRole('client');

    $this->actingAs($admin)
        ->get(route('users.edit', $client))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Users/Edit')
            ->where('user.id', (string) $client->id)
            ->where('user.phone', $client->phone)
            ->where('user.asal', $client->asal)
            ->has('roles', 3));
});

test('authenticated users can open customer service', function () {
    $this->actingAs(userWithRole('client'))
        ->get(route('customer-service.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('customer-service'));
});

test('only admins can open the customer support inbox', function () {
    $admin = userWithRole('admin');
    $client = userWithRole('client');

    $this->actingAs($admin)
        ->get(route('admin.customer-service.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('admin-customer-service'));

    $this->actingAs($client)
        ->get(route('admin.customer-service.index'))
        ->assertForbidden();
});
