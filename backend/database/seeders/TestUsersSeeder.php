<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class TestUsersSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Usuario de prueba - Cliente regular
        $testUser = User::firstOrCreate(
            ['email' => 'usuario@test.com'],
            [
                'name' => 'Usuario de Prueba',
                'first_name' => 'Usuario',
                'last_name' => 'Prueba',
                'password' => Hash::make('usuario123'),
                'phone' => '+59170123456',
                'address_line1' => 'Av. Arce #123',
                'address_line2' => 'Edificio Test, Piso 5',
                'city' => 'La Paz',
                'state' => 'La Paz',
                'postal_code' => '00001',
                'email_verified_at' => now(),
                'accepted_terms_at' => now(),
            ]
        );
        
        $this->command->info('✓ Usuario de prueba creado: usuario@test.com / usuario123');

        // Usuario administrador de prueba
        $adminUser = User::firstOrCreate(
            ['email' => 'admin@test.com'],
            [
                'name' => 'Admin de Prueba',
                'first_name' => 'Admin',
                'last_name' => 'Prueba',
                'password' => Hash::make('admin123'),
                'phone' => '+59170654321',
                'address_line1' => 'Oficina Central',
                'city' => 'La Paz',
                'state' => 'La Paz',
                'email_verified_at' => now(),
                'accepted_terms_at' => now(),
            ]
        );

        // Asignar rol de admin
        if (!$adminUser->hasRole('admin')) {
            $adminUser->assignRole('admin');
        }

        $this->command->info('✓ Usuario admin creado: admin@test.com / admin123');
        $this->command->info('');
        $this->command->info('═══════════════════════════════════════');
        $this->command->info('  USUARIOS DE PRUEBA CREADOS  ');
        $this->command->info('═══════════════════════════════════════');
        $this->command->info('');
        $this->command->info('Usuario Regular:');
        $this->command->info('  Email: usuario@test.com');
        $this->command->info('  Password: usuario123');
        $this->command->info('');
        $this->command->info('Usuario Admin:');
        $this->command->info('  Email: admin@test.com');
        $this->command->info('  Password: admin123');
        $this->command->info('');
        $this->command->info('═══════════════════════════════════════');
    }
}
