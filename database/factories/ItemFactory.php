<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Item>
 */
class ItemFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->words(random_int(2, 4), true),
            'description' => fake()->paragraph(),
            'category' => fake()->randomElement(['Electronics', 'Office Supplies', 'Equipment', 'Furniture', 'Tools', 'Software']),
            'quantity' => fake()->numberBetween(1, 100),
            'price' => fake()->randomFloat(2, 10, 2000),
            'location' => fake()->randomElement(['Storage Room A', 'Storage Room B', 'Office Floor 1', 'Office Floor 2', 'Warehouse']),
            'status' => fake()->randomElement(['active', 'inactive', 'maintenance']),
            'created_by' => User::factory(),
        ];
    }

    /**
     * Indicate that the item is out of stock.
     */
    public function outOfStock(): static
    {
        return $this->state(fn (array $attributes) => [
            'quantity' => 0,
            'status' => 'inactive',
        ]);
    }

    /**
     * Indicate that the item is in maintenance.
     */
    public function inMaintenance(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'maintenance',
        ]);
    }

    /**
     * Indicate that the item is expensive.
     */
    public function expensive(): static
    {
        return $this->state(fn (array $attributes) => [
            'price' => fake()->randomFloat(2, 1000, 10000),
        ]);
    }
}