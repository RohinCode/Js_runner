require("dotenv").config();

const { Telegraf } = require("telegraf");
const createUser = require("./middlewares/createUser");
const checkBlock = require("./middlewares/checkBlock");

const bot = new Telegraf(process.env.BOT_TOKEN);

require("./startup/errorHandler")(bot);

async function startBot() {
  try {
    await require("./startup/db")();

    console.log("MongoDB connected successfully!");

    bot.use(async (ctx, next) => {
      await createUser(ctx);

      if (!(await checkBlock(ctx))) return;

      await next();
    });

    require("./commands/index")(bot);

    await bot.launch({
      webhook: {
        domain: process.env.WEBHOOK_DOMAIN,
        port: process.env.PORT || 3000,
        hookPath: "/telegram-webhook",
      },
    });

    console.log("Bot is running...");
  } catch (error) {
    console.error("Bot startup failed:", error);
    process.exit(1);
  }
}

startBot();
