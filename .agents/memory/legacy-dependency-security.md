---
name: Legacy dependency firewall compatibility
description: Replit's package firewall rejects vulnerable transitive archives in this older Node app.
---

When refreshing dependencies, keep the safe `form-data` override and preserve the legacy Socket.IO protocol compatibility between the server and bundled browser client.

**Why:** The imported lockfile's older transitive packages were blocked by Replit's security registry; the compatible dependency set now installs and passes a local Socket.IO connection check.

**How to apply:** Retain these compatibility constraints during dependency updates. Before changing the Socket.IO major version, update both client and server protocol versions together and verify a real connection.
