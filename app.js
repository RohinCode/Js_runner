require("dotenv").config();

const { Telegraf } = require("telegraf");
const http = require("http");

const createUser = require("./middlewares/createUser");
const checkBlock = require("./middlewares/checkBlock");

const bot = new Telegraf(process.env.BOT_TOKEN);

require("./startup/errorHandler")(bot);

const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;
const WEBHOOK_DOMAIN = process.env.WEBHOOK_DOMAIN.replace(
  /^https?:\/\//,
  "",
).replace(/\/$/, "");

const webhookPath = "/telegram-webhook";
const port = process.env.PORT || 3000;

async function startBot() {
  try {
    await require("./startup/db")();

    console.log("MongoDB connected!");

    bot.use(async (ctx, next) => {
      await createUser(ctx);

      if (!(await checkBlock(ctx))) return;

      await next();
    });

    require("./commands/index")(bot);

    bot.catch((error, ctx) => {
      console.error("TELEGRAM BOT ERROR:", {
        message: error.message,
        userId: ctx.from?.id,
        username: ctx.from?.username,
      });
    });


    const webhookCallback = bot.webhookCallback(webhookPath);

    const server = http.createServer((req, res) => {
      const pathname = new URL(req.url, "http://localhost").pathname;

      if (pathname === webhookPath && req.method === "POST") {
        const secret = req.headers["x-telegram-bot-api-secret-token"];

        if (secret !== WEBHOOK_SECRET) {
          res.writeHead(403);
          return res.end("Forbidden");
        }

        return webhookCallback(req, res);
      }

      res.writeHead(200);
      res.end("JS Runner is running!");
    });

    server.listen(port, "0.0.0.0", async () => {
      console.log(`Server running on port ${port}`);

      try {
        const webhookUrl = `https://${WEBHOOK_DOMAIN}${webhookPath}`;

        await bot.telegram.setWebhook(webhookUrl, {
          secret_token: WEBHOOK_SECRET,
        });

        console.log("Webhook set successfully!");

        const info = await bot.telegram.getWebhookInfo();

        console.log("Webhook info:", info);
      } catch (error) {
        console.error("WEBHOOK SETUP ERROR:", error);

        server.close();
        process.exit(1);
      }
    });
  } catch (error) {
    console.error("BOT STARTUP ERROR:", error);
    process.exit(1);
  }
}

startBot();