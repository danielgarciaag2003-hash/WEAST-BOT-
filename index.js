const { Client, GatewayIntentBits } = require('discord.js');
const { joinVoiceChannel } = require('@discordjs/voice');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
  ],
});

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  if (message.content === '!entrar') {
    const canal = message.member?.voice.channel;
    if (!canal) {
      return message.reply('Primero métete a una sala de voz.');
    }

    joinVoiceChannel({
      channelId: canal.id,
      guildId: canal.guild.id,
      adapterCreator: canal.guild.voiceAdapterCreator,
    });

    message.reply(`Me uní a **${canal.name}**.`);
  }
});

client.login(process.env.discordtoken);
client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  if (message.content === '!entrar') {
    const canal = message.member?.voice.channel;
    if (!canal) {
      return message.reply('¡Primero métete a un canal de voz!');
    }

    joinVoiceChannel({
      channelId: canal.id,
      guildId: canal.guild.id,
      adapterCreator: canal.guild.voiceAdapterCreator,
    });

    message.reply(`Me uní a **${canal.name}**.`);
  }
});
