const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

// bot's tokens
const TOKEN = "token here";
const CLIENT_ID = "bot's id here";
const GUILD_ID = "server id here";

// the /poll command
const commands = [
  new SlashCommandBuilder()
    .setName("poll")
    .setDescription("Start a poll")
    .addStringOption(opt =>
      opt.setName("question")
        .setDescription("Poll's question")
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName("option1")
        .setDescription("First option")
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName("option2")
        .setDescription("Second option")
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName("option3")
        .setDescription("Third option")
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("option4")
        .setDescription("Fourth option")
        .setRequired(false)
    )
    .addStringOption(opt =>
      opt.setName("option5")
        .setDescription("Fifth option")
        .setRequired(false)
    )
].map(cmd => cmd.toJSON());

const rest = new REST({ version: "10" }).setToken(TOKEN);

// on cmd

(async () => {
  try {
    console.log("setting up...");
    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );
    console.log("bot sucessfully registered!");
  } catch (err) {
    console.error(err);
  }
})();

client.on("ready", () => {
  console.log(`bot on as ${client.user.tag}`);
});

client.on("interactionCreate", async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "poll") return;

  const question = interaction.options.getString("question");

  const options = [];
  const txts = [];

  for (let i = 1; i <= 5; i++) {
    const txt = interaction.options.getString(`option${i}`);
    txts.push(txt);
  }

  const emojis = ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣"];

  txts.forEach((t, i) => {
    if (t) {
      options.push({
        text: t,
        emoji: { name: emojis[i] }
      });
    }
  });

  await interaction.reply({
    poll: {
      question: { text: question },
      answers: options,
      allow_multiselect: false,
      duration: 24 // the poll will last 1 day
    }
  });
});

client.login(TOKEN);