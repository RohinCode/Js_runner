const runCode = require("../runner");
const checkMembership = require("../middlewares/checkMemdership");
const { sendBroadcast } = require("./admin/broadcast");
const {
  demoteUser,
  blockUser,
  unblockUser,
  promoteUser,
} = require("./admin/userManagement");

const consumeMessage = require("../utils/quota");

module.exports = (bot) => {
  bot.on("text", async (ctx) => {
    if (await sendBroadcast(ctx, bot)) return;
    if (await demoteUser(bot, ctx)) return;
    if (await blockUser(bot, ctx)) return;
    if (await unblockUser(ctx)) return;
    if (await promoteUser(ctx)) return;
    const isMember = await checkMembership(ctx);
    if (!isMember) return;

    if (ctx.message.text.startsWith("/") || ctx.message.text.startsWith("@"))
      return;

    if (!(await consumeMessage(ctx.from.id))) {
      return ctx.reply("سهمیه اجرای کد امروزت تموم شده!");
    }

    const result = runCode(ctx.message.text);

    const safeOutput =
      result.output.length > 4000
        ? result.output.slice(0, 4000) + "\n\n. خروجی زیاد بود. کوتاهش کردم"
        : result.output;

    await ctx.reply(safeOutput);
  });
};
