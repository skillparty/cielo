<?php

namespace App\Console\Commands;

use App\Models\User;
use Illuminate\Console\Command;

class VerifyAllUsers extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'users:verify-all';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Verificar todos los usuarios no verificados (solo para desarrollo)';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        if (!app()->environment('local')) {
            $this->error('Este comando solo puede ejecutarse en entorno local de desarrollo');
            return 1;
        }

        $unverifiedUsers = User::whereNull('email_verified_at')->get();

        if ($unverifiedUsers->isEmpty()) {
            $this->info('✓ No hay usuarios sin verificar');
            return 0;
        }

        $this->info('Verificando ' . $unverifiedUsers->count() . ' usuario(s)...');

        foreach ($unverifiedUsers as $user) {
            $user->email_verified_at = now();
            $user->save();
            $this->line('  ✓ ' . $user->email . ' - verificado');
        }

        $this->newLine();
        $this->info('✓ Todos los usuarios han sido verificados exitosamente');

        return 0;
    }
}
