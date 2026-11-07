---
name: External notification failures
description: Discord notification delivery must remain optional and separate from core chat availability.
---

Treat outbound Discord notifications as best-effort. Missing configuration or a failed delivery must not interrupt chat or bring down the server.

**Why:** The imported webhook endpoint was stale and a delivery rejection propagated as an uncaught exception, shutting down the app after a chat message.

**How to apply:** Keep external notification configuration in Replit Secrets and catch asynchronous delivery failures at the integration boundary.
