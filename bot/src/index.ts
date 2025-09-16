import { Client, GatewayIntentBits, Partials, TextChannel } from "discord.js";
import { appendRow } from "./googleSheets";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.Channel],
});

const DISCORD_TOKEN = process.env.DISCORD_TOKEN as string;
const SPREADSHEET_ID = process.env.SPREADSHEET_ID as string;
const VERIFY_CHANNEL_ID = process.env.VERIFY_CHANNEL_ID as string;
const MEMBER_ROLE_ID = process.env.MEMBER_ROLE_ID as string;

client.once("ready", () => {
  console.log(`✅ Logged in as ${client.user?.tag}`);
});

client.on("guildMemberAdd", async (member) => {
  const verifyChannel = member.guild.channels.cache.get(
    VERIFY_CHANNEL_ID
  ) as TextChannel;
  if (!verifyChannel) return;

  verifyChannel.send(
    `👋 Welcome <@${member.id}>! Please reply here with your **in-game UserID** to unlock the server.`
  );
});

client.on("messageCreate", async (message) => {
  if (message.channel.id !== VERIFY_CHANNEL_ID) return;
  if (message.author.bot) return;

  const userId = message.content.trim();
  const member = await message.guild?.members.fetch(message.author.id);
  if (!member) return;

  await appendRow(SPREADSHEET_ID, [
    message.author.tag,
    message.author.id,
    userId,
    new Date().toISOString(),
  ]);

  await member.roles.add(MEMBER_ROLE_ID);
  await message.delete();

  const verifyChannel = message.channel as TextChannel;
  verifyChannel
    .send(`✅ <@${message.author.id}> your UserID has been recorded. Welcome!`)
    .then((msg) => setTimeout(() => msg.delete(), 5000));
});

client.login(DISCORD_TOKEN);

const app = express();
app.get("/", (_, res) => res.send("Bot is running!"));
app.listen(3000, () => console.log("🌐 Express server running on port 3000"));
