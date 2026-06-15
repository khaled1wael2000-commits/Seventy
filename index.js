
require('dotenv').config();
const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

const commands = [
 new SlashCommandBuilder().setName('فلوس').setDescription('عرض الرصيد'),
 new SlashCommandBuilder().setName('راتب').setDescription('استلام الراتب')
];

async function deploy() {
 const rest = new REST({version:'10'}).setToken(process.env.TOKEN);
 await rest.put(
   Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
   { body: commands.map(c=>c.toJSON()) }
 );
}

client.once('ready', ()=> console.log(`Logged in as ${client.user.tag}`));

client.on('interactionCreate', async (i)=>{
 if(!i.isChatInputCommand()) return;
 if(i.commandName==='فلوس') return i.reply('رصيدك: 1000 ﷼');
 if(i.commandName==='راتب') return i.reply('استلمت راتب 500 ﷼');
});

deploy().then(()=>client.login(process.env.TOKEN));
