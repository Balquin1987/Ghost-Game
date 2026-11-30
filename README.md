# Hearthbound

A browser game served by PHP and Apache. The included `Dockerfile` is ready for Docker-based hosting, and `compose.yaml` provides a local container setup.

## Deploy on a Docker hosting platform

1. Push this project to a GitHub repository. Keep `game-saves/*.json` out of the repository; `.gitignore` is included for that purpose.
2. In your hosting platform, connect the repository and select **Dockerfile** (or Docker as the build method).
3. Configure the web service to use container port **80**.
4. Add persistent storage mounted at **`/var/www/html/game-saves`**. The game stores server-side saves there; without persistent storage, saves may be lost when the container is replaced or redeployed.
5. Deploy the service and open the public URL provided by the platform.

The application does not require Node.js or external packages. Keep the save-data volume private and do not commit player save files or credentials to GitHub.

## Files

- `Dockerfile` — PHP 8.3 with Apache.
- `compose.yaml` — local container configuration, exposed on port 8080, with persistent game saves.
- `index.php` — serves the game and handles server-side save requests.
