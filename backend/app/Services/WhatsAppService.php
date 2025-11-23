<?php

namespace App\Services;

use Twilio\Rest\Client;
use Illuminate\Support\Facades\Log;

class WhatsAppService
{
    protected $twilio;
    protected $fromNumber;

    public function __construct()
    {
        $sid = config('services.twilio.sid');
        $token = config('services.twilio.token');
        $this->fromNumber = config('services.twilio.whatsapp_number');
        
        $this->twilio = new Client($sid, $token);
    }

    /**
     * Send verification code via WhatsApp
     */
    public function sendVerificationCode(string $phoneNumber, string $code): bool
    {
        try {
            // Format phone number for WhatsApp (must include country code)
            $formattedNumber = $this->formatPhoneNumber($phoneNumber);
            
            $message = "Tu código de verificación para Cielo Carnes es: {$code}\n\nEste código expira en 10 minutos.";
            
            $this->twilio->messages->create(
                "whatsapp:{$formattedNumber}",
                [
                    'from' => "whatsapp:{$this->fromNumber}",
                    'body' => $message
                ]
            );

            Log::info("WhatsApp verification code sent to {$formattedNumber}");
            return true;
        } catch (\Exception $e) {
            Log::error("Failed to send WhatsApp message: " . $e->getMessage());
            return false;
        }
    }

    /**
     * Format phone number to international format
     */
    protected function formatPhoneNumber(string $phone): string
    {
        // Remove any non-numeric characters
        $phone = preg_replace('/[^0-9]/', '', $phone);
        
        // If phone doesn't start with country code, add Bolivia's code (+591)
        if (!str_starts_with($phone, '591')) {
            $phone = '591' . $phone;
        }
        
        return '+' . $phone;
    }

    /**
     * Send welcome message after registration
     */
    public function sendWelcomeMessage(string $phoneNumber, string $firstName): bool
    {
        try {
            $formattedNumber = $this->formatPhoneNumber($phoneNumber);
            
            $message = "Bienvenido/a {$firstName} a Cielo Carnes!\n\n" .
                      "Gracias por registrarte. Ahora puedes disfrutar de nuestros productos premium y ofertas exclusivas.";
            
            $this->twilio->messages->create(
                "whatsapp:{$formattedNumber}",
                [
                    'from' => "whatsapp:{$this->fromNumber}",
                    'body' => $message
                ]
            );

            return true;
        } catch (\Exception $e) {
            Log::error("Failed to send WhatsApp welcome message: " . $e->getMessage());
            return false;
        }
    }
}
