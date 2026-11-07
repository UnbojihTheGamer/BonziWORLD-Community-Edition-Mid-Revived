# Running on Replit

This project is a Node.js app with its browser client in `build/www`.

- Start the app with Replit's **Run** button or `npm start`.
- The web server listens on port 5000, which Replit uses for the preview.
- The server creates `json/settings.json` from `json/settings.example.json` on first start.
- Replit mode is enabled in the example settings so Socket.IO accepts Replit preview connections.
- Discord message notifications are optional. Set the `DISCORD_WEBHOOK_URL` secret to enable them; failed delivery will not stop chat.
