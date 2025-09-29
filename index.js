const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: "your-aternos-server.aternos.me", // put your Aternos server IP here
  port: 25565,
  username: "AFK_Bot"
})

bot.on('spawn', () => {
  console.log("✅ Bot has joined the server and is AFK!")
})
