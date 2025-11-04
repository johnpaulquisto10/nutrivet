<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Feed;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Seed roles first
        $this->call([
            RoleSeeder::class,
        ]);

        // Create admin user
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@nutrivet.local',
            'password' => Hash::make('password'),
            'phone' => '+63 912 345 6789',
            'address' => 'Bansud, Oriental Mindoro, Philippines',
        ]);
        $admin->assignRole('admin');

        // Create regular user
        $user = User::create([
            'name' => 'Farmer Juan',
            'email' => 'farmer@nutrivet.local',
            'password' => Hash::make('password'),
            'phone' => '+63 923 456 7890',
            'address' => 'Bansud, Oriental Mindoro, Philippines',
        ]);
        $user->assignRole('user');

        // Create sample feeds
        $feeds = [
            [
                'name' => 'Cattle Feed Concentrate',
                'type' => 'Concentrate',
                'protein' => 18.5,
                'fat' => 3.2,
                'fiber' => 8.0,
                'moisture' => 12.0,
                'description' => 'High-protein concentrate for cattle',
                'applicable_species' => 'Cattle',
            ],
            [
                'name' => 'Swine Complete Feed',
                'type' => 'Complete Feed',
                'protein' => 16.0,
                'fat' => 4.5,
                'fiber' => 5.0,
                'moisture' => 13.0,
                'description' => 'Complete feed for growing pigs',
                'applicable_species' => 'Swine',
            ],
            [
                'name' => 'Goat Roughage Mix',
                'type' => 'Roughage',
                'protein' => 12.0,
                'fat' => 2.0,
                'fiber' => 25.0,
                'moisture' => 15.0,
                'description' => 'High-fiber roughage for goats',
                'applicable_species' => 'Goat',
            ],
            [
                'name' => 'Poultry Starter Feed',
                'type' => 'Complete Feed',
                'protein' => 20.0,
                'fat' => 3.5,
                'fiber' => 4.0,
                'moisture' => 11.0,
                'description' => 'Starter feed for young poultry',
                'applicable_species' => 'Poultry',
            ],
        ];

        foreach ($feeds as $feed) {
            Feed::create($feed);
        }

        $this->command->info('Database seeded successfully!');
        $this->command->info('Admin: admin@nutrivet.local / password');
        $this->command->info('User: farmer@nutrivet.local / password');
    }
}
