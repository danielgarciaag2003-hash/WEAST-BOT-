const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers, GatewayIntentBits.MessageContent]
});

client.once('ready', () => {
  console.log(`Conectado como ${client.user.tag}`);
});

client.login('MTU4NzcwNDgyNTM3NjgwMDg0MA.GFiC1y.ui8xz9Mi0_Ldeq7-38yk5mwJl65UMzecuL77Ws');
