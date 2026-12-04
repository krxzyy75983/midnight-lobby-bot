const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Midnight Lobby online as ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot || !message.guild) return;

  if (message.content === "?ping") {
    message.reply("Pong! I'm online!");
  }

  if (message.content === "?help") {
    message.reply("Commands: ?ping and ?help");
  }
});

client.login(process.env.DISCORD_TOKEN);MTU3MjYzMzA3MDY2NDY3OTQyNA.GSE7dK.MOkPUcb-b7iZwAlKjCszzlNGUssLVX7TgVrZx4
