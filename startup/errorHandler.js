const logger = require("./logger");
const reportError = require("../utils/sendErorToOwner");

module.exports = (bot) => {
  bot.catch(async (err, ctx) => {
    logger.error(err);

    await reportError(ctx, err);

    ctx
      .reply("❌ خطایی رخ داد. لطفاً دوباره تلاش کن.")
      .catch((error) => logger.error(error));
  });

  process.on("uncaughtException", (err) => {
    logger.error("Uncaught Exception:", err);
    process.exit(1);
  });

  process.on("unhandledRejection", (err) => {
    logger.error("Unhandled Rejection:", err);
    process.exit(1);
  });
};
