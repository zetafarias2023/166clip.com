# ZETA166 BUYER BOT

Bot de Discord que publica una **réplica visual** en azul de los mensajes escritos en un canal concreto por miembros que tienen el rol COMPRADOR.

**Importante:** el mensaje original permanece visible. La réplica la publica el bot, con una etiqueta clara de COMPRADOR; no se hace pasar por el usuario.

## Requisitos

- Node.js 20 o superior.
- Aplicación/bot creado en https://discord.com/developers/applications
- En Discord Developer Portal > Bot, activar los intents privilegiados:
  - Server Members Intent
  - Message Content Intent
- Invitar el bot al servidor con estos permisos:
  - View Channels
  - Read Message History
  - Send Messages
  - Embed Links

No necesita Administrator ni Manage Webhooks.

## IDs de Discord

En Discord: Ajustes de usuario > Avanzado > activar Developer Mode.
Luego clic derecho en:
- el icono del servidor > Copy Server ID
- el canal #general > Copy Channel ID
- el rol COMPRADOR en Ajustes del servidor > Roles > clic derecho/copy ID (o desde la lista de roles, según el cliente).

## Variables de entorno

Copia `.env.example` a `.env` para probar localmente y completa:
- DISCORD_TOKEN
- GUILD_ID
- CHANNEL_ID
- BUYER_ROLE_ID

Nunca publiques el token, no lo subas a GitHub y no lo compartas por chat.

## Probar localmente

```bash
npm install
npm start
```

## Render

Este proyecto usa un **Background Worker**, no un Web Service. En Render:
1. Sube el contenido de esta carpeta a un repositorio privado de GitHub.
2. En Render, New > Background Worker y conecta el repositorio.
3. Runtime: Node.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Añade las cuatro variables de entorno de arriba.
7. Crea el worker y revisa los logs.

El archivo `render.yaml` configura un worker `starter`. Los workers de Render requieren un plan pago; el servicio gratuito no garantiza que un bot Gateway esté conectado 24/7. Comprueba el precio vigente en https://render.com/pricing antes de confirmar.

## Comportamiento

- Solo escucha mensajes del servidor y canal configurados.
- Solo replica mensajes de miembros con el ID del rol COMPRADOR.
- Ignora bots y webhooks para evitar bucles.
- Usa un embed azul (#3498DB), avatar del autor y una firma visible del bot.
- No borra el mensaje original ni usa tokens de usuario.
