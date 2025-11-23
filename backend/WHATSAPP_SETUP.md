# Configuración de WhatsApp con Twilio

Este documento explica cómo configurar el sistema de verificación por WhatsApp usando Twilio.

## Requisitos

- Cuenta de Twilio (gratuita o de pago)
- Número de WhatsApp de Twilio

## Pasos de Configuración

### 1. Crear cuenta en Twilio

1. Ve a [https://www.twilio.com/](https://www.twilio.com/)
2. Crea una cuenta gratuita o inicia sesión
3. Verifica tu número de teléfono

### 2. Obtener credenciales de Twilio

1. En el dashboard de Twilio, busca:
   - **Account SID**: Tu identificador de cuenta
   - **Auth Token**: Tu token de autenticación
2. Copia estos valores

### 3. Configurar WhatsApp Sandbox (Desarrollo)

Para desarrollo, Twilio ofrece un sandbox de WhatsApp:

1. En el dashboard de Twilio, ve a **Messaging** > **Try it out** > **Send a WhatsApp message**
2. Sigue las instrucciones para conectar tu número de WhatsApp al sandbox
3. Envía el mensaje de activación desde tu WhatsApp al número sandbox
4. Copia el número de WhatsApp del sandbox (formato: `whatsapp:+14155238886`)

### 4. Configurar variables de entorno

Agrega estas variables a tu archivo `.env`:

```env
TWILIO_SID=tu_account_sid_aqui
TWILIO_TOKEN=tu_auth_token_aqui
TWILIO_WHATSAPP_NUMBER=+14155238886
```

### 5. Para Producción

Para usar WhatsApp en producción, necesitas:

1. Solicitar un número de WhatsApp Business a Twilio
2. Completar el proceso de aprobación de Facebook/Meta
3. Configurar templates de mensajes aprobados
4. Actualizar `TWILIO_WHATSAPP_NUMBER` con tu número aprobado

## Endpoints de API

### Enviar código de verificación

```bash
POST /api/v1/auth/send-code
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "phone": "69420542",
  "method": "whatsapp"
}
```

### Verificar código

```bash
POST /api/v1/auth/verify-code
Content-Type: application/json

{
  "email": "usuario@ejemplo.com",
  "phone": "69420542",
  "code": "123456"
}
```

### Registrar usuario

```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "firstName": "Juan",
  "lastName": "Pérez",
  "email": "juan@ejemplo.com",
  "phone": "69420542",
  "verificationType": "whatsapp"
}
```

## Formato de número de teléfono

El sistema automáticamente formatea los números de teléfono:
- Números bolivianos sin código de país se les agrega `+591`
- Ejemplo: `69420542` → `+59169420542`

## Mensajes enviados

### Código de verificación
```
Tu código de verificación para Cielo Carnes es: 123456

Este código expira en 10 minutos.
```

### Mensaje de bienvenida
```
Bienvenido/a Juan a Cielo Carnes!

Gracias por registrarte. Ahora puedes disfrutar de nuestros productos premium y ofertas exclusivas.
```

## Pruebas

Para probar el sistema en desarrollo:

1. Conecta tu WhatsApp al sandbox de Twilio
2. Usa el frontend en `http://localhost:3000/register`
3. Selecciona "WhatsApp" como método de verificación
4. Recibirás el código en tu WhatsApp conectado al sandbox

## Límites y Costos

### Sandbox (Desarrollo)
- **Gratis**
- Solo números de WhatsApp autorizados manualmente
- Límite de mensajes por día

### Producción
- Costo por mensaje (varía según país)
- Bolivia: ~$0.005 - $0.02 USD por mensaje
- Números ilimitados después de aprobación
- Templates de mensajes requeridos

## Troubleshooting

### Error: "Failed to send WhatsApp message"

1. Verifica que las credenciales en `.env` sean correctas
2. Confirma que el número de destino está conectado al sandbox
3. Revisa los logs en `storage/logs/laravel.log`

### El mensaje no llega

1. Verifica que enviaste el mensaje de activación al sandbox
2. Confirma que el formato del número es correcto (+591...)
3. Revisa el dashboard de Twilio para ver el estado del mensaje

### Código expirado

Los códigos expiran después de 10 minutos. El usuario debe solicitar un nuevo código.

## Alternativas a Twilio

Si prefieres otra solución, puedes modificar `WhatsAppService.php`:

- **MessageBird**: Similar a Twilio
- **WhatsApp Business API**: Directamente con Meta
- **Vonage (Nexmo)**: Otra opción popular
- **Infobip**: Proveedor con presencia en Latinoamérica

## Recursos

- [Documentación de Twilio WhatsApp](https://www.twilio.com/docs/whatsapp)
- [API Reference](https://www.twilio.com/docs/whatsapp/api)
- [Sandbox Setup](https://www.twilio.com/docs/whatsapp/sandbox)
