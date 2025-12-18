<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\WhatsAppService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Carbon\Carbon;

class AuthController extends Controller
{
    /**
     * Login user
     */
    public function login(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Las credenciales proporcionadas son incorrectas.'],
            ]);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'message' => 'Inicio de sesión exitoso',
            'data' => [
                'user' => $user,
                'token' => $token,
            ]
        ]);
    }

    /**
     * Register user
     */
    public function register(Request $request): JsonResponse
    {
        $request->validate([
            'firstName' => 'required|string|max:255',
            'lastName' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'phone' => 'required|string|max:20',
            'password' => 'nullable|string|min:8|confirmed',
            'verificationType' => 'nullable|in:email,whatsapp',
        ]);

        $fullName = $request->firstName . ' ' . $request->lastName;

        $user = User::create([
            'name' => $fullName,
            'first_name' => $request->firstName,
            'last_name' => $request->lastName,
            'email' => $request->email,
            'password' => $request->password ? Hash::make($request->password) : null,
            'phone' => $request->phone,
            'verification_method' => $request->verificationType ?? 'whatsapp',
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        // Send welcome message via WhatsApp
        if ($request->verificationType === 'whatsapp') {
            $whatsappService = app(WhatsAppService::class);
            $whatsappService->sendWelcomeMessage($request->phone, $request->firstName);
        }

        return response()->json([
            'message' => 'Usuario registrado exitosamente',
            'data' => [
                'user' => $user,
                'token' => $token,
            ]
        ], 201);
    }

    /**
     * Logout user
     */
    public function logout(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Sesión cerrada exitosamente'
        ]);
    }

    /**
     * Get authenticated user
     */
    public function user(Request $request): JsonResponse
    {
        return response()->json([
            'data' => $request->user()
        ]);
    }

    /**
     * Send verification code
     */
    public function sendCode(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'phone' => 'required|string',
            'method' => 'required|in:email,whatsapp',
        ]);

        // Generate 6-digit code
        $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        
        // Check if user already exists
        $user = User::where('email', $request->email)->first();
        
        if ($user) {
            return response()->json([
                'success' => false,
                'message' => 'Este correo electrónico ya está registrado'
            ], 422);
        }

        // Store code temporarily (you can use cache or database)
        $expiresAt = Carbon::now()->addMinutes(10);
        
        // Create temporary user record to store verification code
        $tempUser = User::updateOrCreate(
            ['email' => $request->email],
            [
                'phone' => $request->phone,
                'verification_code' => $code,
                'verification_code_expires_at' => $expiresAt,
                'verification_method' => $request->method,
            ]
        );

        // Send code based on method
        if ($request->method === 'whatsapp') {
            $whatsappService = app(WhatsAppService::class);
            $sent = $whatsappService->sendVerificationCode($request->phone, $code);
            
            if (!$sent) {
                return response()->json([
                    'success' => false,
                    'message' => 'Error al enviar el código por WhatsApp'
                ], 500);
            }
        } else {
            // Send via email
            try {
                Mail::raw(
                    "Tu código de verificación para Cielo Carnes es: {$code}\n\nEste código expira en 10 minutos.",
                    function ($message) use ($request) {
                        $message->to($request->email)
                                ->subject('Código de verificación - Cielo Carnes');
                    }
                );
            } catch (\Exception $e) {
                return response()->json([
                    'success' => false,
                    'message' => 'Error al enviar el código por email'
                ], 500);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Código de verificación enviado exitosamente'
        ]);
    }

    /**
     * Verify code
     */
    public function verifyCode(Request $request): JsonResponse
    {
        $request->validate([
            'email' => 'required|email',
            'phone' => 'required|string',
            'code' => 'required|string|size:6',
        ]);

        $user = User::where('email', $request->email)
                    ->where('phone', $request->phone)
                    ->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Usuario no encontrado'
            ], 404);
        }

        // Check if code matches and hasn't expired
        if ($user->verification_code !== $request->code) {
            return response()->json([
                'success' => false,
                'message' => 'Código de verificación incorrecto'
            ], 422);
        }

        if (Carbon::now()->isAfter($user->verification_code_expires_at)) {
            return response()->json([
                'success' => false,
                'message' => 'El código de verificación ha expirado'
            ], 422);
        }

        // Clear verification code
        $user->update([
            'verification_code' => null,
            'verification_code_expires_at' => null,
            'email_verified_at' => Carbon::now(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Código verificado exitosamente'
        ]);
    }

    /**
     * Google OAuth login
     */
    public function googleLogin(Request $request): JsonResponse
    {
        $request->validate([
            'token' => 'required|string',
        ]);

        // Here you would verify the Google token
        // For now, this is a placeholder
        try {
            // Verify token with Google
            // $googleUser = // verify with Google API
            
            // Find or create user
            // $user = User::updateOrCreate(
            //     ['email' => $googleUser->email],
            //     [
            //         'name' => $googleUser->name,
            //         'google_id' => $googleUser->id,
            //         'avatar_url' => $googleUser->avatar,
            //         'email_verified_at' => now(),
            //     ]
            // );

            // $token = $user->createToken('auth-token')->plainTextToken;

            return response()->json([
                'message' => 'Google login - To be implemented',
                'data' => [
                    // 'user' => $user,
                    // 'token' => $token,
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al iniciar sesión con Google',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
