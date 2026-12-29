const mineflayer = require("mineflayer");
const express = require("express");
const app = express();
app.get("/", (req, res) => res.send("OK"));
app.listen(3000);
process.on("uncaughtException", (err) => console.log("ERR:", err.message));
function start() {
  const bot = mineflayer.createBot({ host: "anchosSMP.aternos.me", username: "AFK_Bot_247", version: "1.21.11" });
  bot.on("spawn", () => {
    console.log("BOT ZASHEL NA SERVER");
    setTimeout(() => bot.chat("/register BotPass247 BotPass247"), 2000);
    setTimeout(() => bot.chat("/login BotPass247"), 4000);
    setInterval(() => {
      bot.setControlState("jump", true);
      setTimeout(() => bot.setControlState("jump", false), 500);
    }, 15000);
  });
  bot.on("kicked", (reason) => console.log("KICKED:", reason));
  bot.on("end", () => setTimeout(start, 10000));
  bot.on("error", (err) => console.log("ERR:", err.message));
}
start();
