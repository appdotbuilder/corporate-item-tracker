<?php

namespace Database\Seeders;

use App\Models\Item;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class ItemTrackingSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::create([
            'name' => 'System Administrator',
            'email' => 'admin@itemtracker.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        // Create regular users
        $user1 = User::create([
            'name' => 'John Smith',
            'email' => 'john@itemtracker.com',
            'password' => Hash::make('password'),
            'role' => 'user',
            'email_verified_at' => now(),
        ]);

        $user2 = User::create([
            'name' => 'Sarah Johnson',
            'email' => 'sarah@itemtracker.com',
            'password' => Hash::make('password'),
            'role' => 'user',
            'email_verified_at' => now(),
        ]);

        // Create sample items
        $items = [
            [
                'name' => 'Dell OptiPlex 7090 Desktop',
                'description' => 'Business desktop computer with Intel Core i5 processor, 16GB RAM, 512GB SSD. Used for general office tasks and productivity applications.',
                'category' => 'Electronics',
                'quantity' => 15,
                'price' => 899.99,
                'location' => 'Office Floor 1',
                'status' => 'active',
                'created_by' => $admin->id,
            ],
            [
                'name' => 'Ergonomic Office Chair',
                'description' => 'Height-adjustable office chair with lumbar support and mesh back. Provides comfort for long work sessions.',
                'category' => 'Furniture',
                'quantity' => 25,
                'price' => 299.50,
                'location' => 'Storage Room A',
                'status' => 'active',
                'created_by' => $user1->id,
            ],
            [
                'name' => 'HP LaserJet Pro Printer',
                'description' => 'Monochrome laser printer with wireless connectivity. Fast printing speeds for office documents.',
                'category' => 'Electronics',
                'quantity' => 3,
                'price' => 179.99,
                'location' => 'Office Floor 2',
                'status' => 'active',
                'created_by' => $user2->id,
            ],
            [
                'name' => 'Office Supply Kit',
                'description' => 'Complete set including pens, notebooks, folders, staplers, and other essential office supplies.',
                'category' => 'Office Supplies',
                'quantity' => 50,
                'price' => 24.99,
                'location' => 'Storage Room B',
                'status' => 'active',
                'created_by' => $admin->id,
            ],
            [
                'name' => 'Standing Desk Converter',
                'description' => 'Adjustable desk converter that transforms any desk into a standing workstation. Promotes better posture and health.',
                'category' => 'Furniture',
                'quantity' => 8,
                'price' => 199.00,
                'location' => 'Storage Room A',
                'status' => 'active',
                'created_by' => $user1->id,
            ],
            [
                'name' => 'Microsoft Office 365 License',
                'description' => 'Annual subscription for Microsoft Office 365 Business Premium. Includes Word, Excel, PowerPoint, Outlook, and cloud storage.',
                'category' => 'Software',
                'quantity' => 100,
                'price' => 144.00,
                'location' => 'Digital License',
                'status' => 'active',
                'created_by' => $admin->id,
            ],
            [
                'name' => 'Logitech Wireless Mouse',
                'description' => 'Ergonomic wireless mouse with long battery life and precision tracking. Compatible with Windows and Mac.',
                'category' => 'Electronics',
                'quantity' => 2,
                'price' => 29.99,
                'location' => 'Office Floor 1',
                'status' => 'active',
                'created_by' => $user2->id,
            ],
            [
                'name' => 'Conference Room Projector',
                'description' => '4K wireless projector for presentations and meetings. Currently undergoing maintenance and calibration.',
                'category' => 'Equipment',
                'quantity' => 1,
                'price' => 799.99,
                'location' => 'Maintenance Area',
                'status' => 'maintenance',
                'created_by' => $admin->id,
            ],
            [
                'name' => 'Industrial Paper Shredder',
                'description' => 'High-capacity cross-cut paper shredder for sensitive documents. Currently not in service.',
                'category' => 'Equipment',
                'quantity' => 1,
                'price' => 459.00,
                'location' => 'Storage Room B',
                'status' => 'inactive',
                'created_by' => $user1->id,
            ],
            [
                'name' => 'Whiteboard Markers Set',
                'description' => 'Set of dry erase markers in various colors for presentations and brainstorming sessions.',
                'category' => 'Office Supplies',
                'quantity' => 12,
                'price' => 15.99,
                'location' => 'Office Floor 2',
                'status' => 'active',
                'created_by' => $user2->id,
            ],
        ];

        foreach ($items as $itemData) {
            Item::create($itemData);
        }

        $this->command->info('Item tracking system seeded with sample data!');
        $this->command->info('Admin user: admin@itemtracker.com / password');
        $this->command->info('Regular users: john@itemtracker.com / password, sarah@itemtracker.com / password');
    }
}