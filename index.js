const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.MessageContent]
});

client.once('ready', () => {
  console.log(`Conectado como ${client.user.tag}`);
});

client.login(process.env.discordtoken)
