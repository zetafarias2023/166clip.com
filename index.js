require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  Events,
  Partials
} = require("discord.js");

const required = ["DISCORD_TOKEN", "GUILD_ID", "CHANNEL_ID", "BUYER_ROLE_ID"];
for (const key of required) {
  if (!process.env[key]) {
    console.error(`Falta la variable de entorno: ${key}`);
    process.exit(1);
  }
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.MessageContent
  ],
  partials: [Partials.Channel, Partials.Message]
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`ZETA166 BUYER BOT conectado como ${readyClient.user.tag}`);
});

client.on(Events.MessageCreate, async (message) => {
  try {
    if (!message.guild || message.author.bot || message.webhookId) return;
    if (message.guild.id !== process.env.GUILD_ID) return;
    if (message.channelId !== process.env.CHANNEL_ID) return;

    const member = message.member ||
      await message.guild.members.fetch(message.author.id).catch(() => null);

    if (!member || !member.roles.cache.has(process.env.BUYER_ROLE_ID)) return;

    const text = message.content?.trim() || "";
    const attachments = [...message.attachments.values()];
    if (!text && attachments.length === 0) return;

    const displayName = member.displayName || message.author.username;
    const embed = new EmbedBuilder()
      .setColor(0x3498DB)
      .setAuthor({
        name: `💎 COMPRADOR • ${displayName}`,
        iconURL: message.author.displayAvatarURL({ size: 128 })
      })
      .setDescription(text ? text.slice(0, 4000) : "📎 Archivo adjunto")
      .setFooter({ text: "Mensaje destacado • ZETA166 BUYER BOT" })
      .setTimestamp(message.createdAt);

    const image = attachments.find(file => file.contentType?.startsWith("image/"));
    if (image) embed.setImage(image.url);

    const otherFiles = attachments.filter(file => file.id !== image?.id);
    if (otherFiles.length) {
      const links = otherFiles.slice(0, 5).map(file => `[${file.name}](${file.url})`).join("\n");
      embed.addFields({ name: "Archivos adjuntos", value: links.slice(0, 1024) });
    }

    await message.channel.send({
      embeds: [embed],
      allowedMentions: { parse: [] }
    });
  } catch (error) {
    console.error("Error procesando mensaje:", error);
  }
});

client.login(process.env.DISCORD_TOKEN).catch((error) => {
  console.error("No se pudo iniciar sesión en Discord:", error);
  process.exit(1);
});
