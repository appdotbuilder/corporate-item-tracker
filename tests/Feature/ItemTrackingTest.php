<?php

namespace Tests\Feature;

use App\Models\Item;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ItemTrackingTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        
        // Create test users
        $this->admin = User::factory()->admin()->create([
            'email' => 'admin@test.com',
        ]);
        
        $this->user = User::factory()->create([
            'email' => 'user@test.com',
        ]);
    }

    public function test_welcome_page_displays_correctly(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('welcome'));
    }

    public function test_dashboard_requires_authentication(): void
    {
        $response = $this->get('/dashboard');

        $response->assertRedirect('/login');
    }

    public function test_authenticated_user_can_view_dashboard(): void
    {
        $response = $this->actingAs($this->user)->get('/dashboard');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('dashboard'));
    }

    public function test_user_can_view_items_index(): void
    {
        $response = $this->actingAs($this->user)->get('/items');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('items/index'));
    }

    public function test_user_can_create_item(): void
    {
        $itemData = [
            'name' => 'Test Item',
            'description' => 'Test description',
            'category' => 'Electronics',
            'quantity' => 10,
            'price' => 99.99,
            'location' => 'Storage Room A',
            'status' => 'active',
        ];

        $response = $this->actingAs($this->user)->post('/items', $itemData);

        $response->assertRedirect();
        $this->assertDatabaseHas('items', [
            'name' => 'Test Item',
            'created_by' => $this->user->id,
        ]);
    }

    public function test_user_can_view_item_details(): void
    {
        $item = Item::factory()->create([
            'created_by' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)->get("/items/{$item->id}");

        $response->assertStatus(200);
        $response->assertSee($item->name);
    }

    public function test_user_can_update_item(): void
    {
        $item = Item::factory()->create([
            'created_by' => $this->user->id,
        ]);

        $updateData = [
            'name' => 'Updated Item Name',
            'description' => 'Updated description',
            'category' => 'Office Supplies',
            'quantity' => 5,
            'price' => 149.99,
            'location' => 'Storage Room B',
            'status' => 'inactive',
        ];

        $response = $this->actingAs($this->user)->put("/items/{$item->id}", $updateData);

        $response->assertRedirect();
        $this->assertDatabaseHas('items', [
            'id' => $item->id,
            'name' => 'Updated Item Name',
        ]);
    }

    public function test_user_can_delete_item(): void
    {
        $item = Item::factory()->create([
            'created_by' => $this->user->id,
        ]);

        $response = $this->actingAs($this->user)->delete("/items/{$item->id}");

        $response->assertRedirect();
        $this->assertDatabaseMissing('items', [
            'id' => $item->id,
        ]);
    }

    public function test_admin_can_view_users_index(): void
    {
        $response = $this->actingAs($this->admin)->get('/users');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => $page->component('users/index'));
    }

    public function test_regular_user_cannot_view_users_index(): void
    {
        $response = $this->actingAs($this->user)->get('/users');

        $response->assertStatus(403);
    }

    public function test_admin_can_create_user(): void
    {
        $userData = [
            'name' => 'New User',
            'email' => 'newuser@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => 'user',
        ];

        $response = $this->actingAs($this->admin)->post('/users', $userData);

        $response->assertRedirect();
        $this->assertDatabaseHas('users', [
            'name' => 'New User',
            'email' => 'newuser@test.com',
            'role' => 'user',
        ]);
    }

    public function test_regular_user_cannot_create_user(): void
    {
        $userData = [
            'name' => 'New User',
            'email' => 'newuser@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
            'role' => 'user',
        ];

        $response = $this->actingAs($this->user)->post('/users', $userData);

        $response->assertStatus(403);
    }

    public function test_admin_can_view_user_details(): void
    {
        $response = $this->actingAs($this->admin)->get("/users/{$this->user->id}");

        $response->assertStatus(200);
        $response->assertSee($this->user->name);
    }

    public function test_admin_can_delete_regular_user(): void
    {
        $userToDelete = User::factory()->create();

        $response = $this->actingAs($this->admin)->delete("/users/{$userToDelete->id}");

        $response->assertRedirect();
        $this->assertDatabaseMissing('users', [
            'id' => $userToDelete->id,
        ]);
    }

    public function test_item_validation_requires_name(): void
    {
        $itemData = [
            'description' => 'Test description',
            'quantity' => 10,
            'status' => 'active',
        ];

        $response = $this->actingAs($this->user)->post('/items', $itemData);

        $response->assertSessionHasErrors('name');
    }

    public function test_item_validation_requires_quantity(): void
    {
        $itemData = [
            'name' => 'Test Item',
            'description' => 'Test description',
            'status' => 'active',
        ];

        $response = $this->actingAs($this->user)->post('/items', $itemData);

        $response->assertSessionHasErrors('quantity');
    }

    public function test_item_validation_requires_status(): void
    {
        $itemData = [
            'name' => 'Test Item',
            'description' => 'Test description',
            'quantity' => 10,
        ];

        $response = $this->actingAs($this->user)->post('/items', $itemData);

        $response->assertSessionHasErrors('status');
    }
}