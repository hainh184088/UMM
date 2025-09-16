# Discord Verification Bot with Google Sheets and ngrok

This project is a Discord bot written in TypeScript that verifies new members by asking for their in-game UserID, saves the information to a Google Sheet, and assigns a role to allow access to the rest of the server. The bot runs inside Docker and optionally exposes an HTTP endpoint via ngrok for slash commands or webhooks.

---

## Features

- Welcomes new members in a dedicated verification channel.
- Requires users to reply with their in-game UserID.
- Saves Discord tag, Discord ID, UserID, and timestamp to a Google Sheet.
- Assigns a "Member" role after successful verification.
- Optional Express server exposed via ngrok for slash commands or webhooks.
- Fully containerized with Docker and Docker Compose.

---

## Project Structure

```
my-discord-bot/
 ├─ bot/
 │   ├─ src/
 │   │   ├─ index.ts
 │   │   └─ googleSheets.ts
 │   ├─ package.json
 │   ├─ tsconfig.json
 │   ├─ Dockerfile
 ├─ docker-compose.yml
 ├─ .env
 ├─ credentials.json
```

---

## Prerequisites

- Node.js v20+
- Docker & Docker Compose
- Discord Bot Token
- Google Cloud Project with Service Account JSON key
- Google Sheet with editor access granted to the service account
- Optional ngrok account (for HTTPS tunneling)

---

## Setup Instructions

### 1. Configure Google Sheets

1. Create a Google Cloud Project.
2. Enable **Google Sheets API** and **Google Drive API**.
3. Create a **Service Account** with Editor role.
4. Generate a **JSON key** and download it as `credentials.json`.
5. Share your Google Sheet with the Service Account email (from `credentials.json`).

### 2. Configure `.env`

Create a `.env` file in the root:

```env
DISCORD_TOKEN=your_discord_bot_token
SPREADSHEET_ID=your_google_sheet_id
VERIFY_CHANNEL_ID=your_verify_channel_id
MEMBER_ROLE_ID=your_member_role_id
NGROK_AUTHTOKEN=your_ngrok_auth_token  # optional
```

### 3. Install dependencies

Inside `bot` folder:

```bash
npm install
```

### 4. Build the TypeScript bot

```bash
npm run build
```

### 5. Run with Docker Compose

```bash
docker-compose up --build -d
```

- `bot` container runs the Discord bot.
- `ngrok` container exposes port 3000 (for slash commands/webhooks) if configured.
- Check ngrok logs for public URL:

```bash
docker logs ngrok
```

### 6. Invite the Bot to Discord

- Generate a bot invite URL with `bot` scope and `applications.commands` scope.
- Ensure the bot has permissions to **read messages**, **send messages**, and **manage roles**.

### 7. Set up Discord Server

1. Create a **Verify** channel where new members will be verified.
2. Create a **Member** role to grant access to the rest of the server.
3. Restrict all other channels to **Member** role only.
4. Restrict `@everyone` to not see the main channels.

---

## Bot Flow

1. New member joins the server.
2. Bot posts a welcome message in `#verify` channel asking for UserID.
3. User replies with their UserID.
4. Bot writes `[DiscordTag, DiscordID, UserID, Timestamp]` to Google Sheet.
5. Bot assigns `Member` role.
6. Bot deletes the verification message and posts a short confirmation.

Optional: Use ngrok for slash commands or webhook interactions via the public HTTPS URL.

---

## Notes

- Make sure `credentials.json` is mounted inside the Docker container.
- For large servers, consider batching Google Sheets writes to avoid rate limits.
- The bot uses Express on port 3000 to allow ngrok tunneling; even if not using slash commands, this does not affect bot functionality.
- Ensure environment variables are correct before starting the bot.

---

## Commands

- **Slash Commands**: Optional, can be added later using the ngrok public URL.
- **Message Verification**: Send your in-game UserID in the `#verify` channel after joining.

---

## License

MIT
