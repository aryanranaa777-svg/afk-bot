const mineflayer = require('mineflayer')

const bot = mineflayer.createBot({
  host: "DHOLAKPUR-dzxi.aternos.me:44234", // put your Aternos server IP here
  port: 44234,
  username: "ROSIE"
})

bot.on('spawn', () => {
  console.log("✅ Bot has joined the server and is AFK!")
})
