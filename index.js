const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require("discord.js");
const express = require("express");

// Express (Render veya Replit gibi platformlarda botun kapanmaması için)
const app = express();
app.get("/", (req, res) => res.send("Bot aktif!"));
app.listen(10000, () => console.log("✅ Web sunucusu 10000 numaralı bağlantı noktasında aktif."));

// Discord client
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// Bot token (Render’da ENV kısmına TOKEN olarak eklemelisin!)
client.login(process.env.TOKEN);

client.on("ready", () => {
  console.log(`✅ ${client.user.tag} olarak giriş yapıldı!`);
});

client.on("messageCreate", async (message) => {
  // Botların mesajlarını yok say
  if (message.author.bot) return;

  // Abone SS kanal ID'sini yaz
  const aboneKanalID = "KANAL_ID_BURAYA"; // 🔧 kendi kanal ID’n ile değiştir

  // Sadece abone ss kanalını dinle
  if (message.channel.id !== aboneKanalID) return;

  // Görsel içeriyor mu kontrol et
  const hasAttachment = message.attachments.size > 0;

  // Görsel yoksa hiçbir şey yapma
  if (!hasAttachment) return;

  // SS atıldıysa gönderilecek embed
  const embed = new EmbedBuilder()
    .setTitle("🎉 Yeni abone SS geldi!")
    .setDescription(`Mesai'deki yetkililerimiz: @mesaide olan yetkililer`)
    .setColor("Green");

  // Düğmeler
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId("kabul")
      .setLabel("✅ Kabul Et")
      .setStyle(ButtonStyle.Success),
    new ButtonBuilder()
      .setCustomId("reddet")
      .setLabel("❌ Reddet")
      .setStyle(ButtonStyle.Danger)
  );

  await message.channel.send({ embeds: [embed], components: [row] });
});

// Buton etkileşimleri
client.on("interactionCreate", async (interaction) => {
  if (!interaction.isButton()) return;

  if (interaction.customId === "kabul") {
    await interaction.reply({ content: "✅ Abone rolü verildi.", ephemeral: true });
  } else if (interaction.customId === "reddet") {
    await interaction.reply({ content: "❌ Abone reddedildi.", ephemeral: true });
  }
});



