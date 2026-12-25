const User = require("../../models/user");
const isAdmin = require("../../middlewares/isAdmin");
module.exports = (bot) => {
  bot.command("showUsers", isAdmin, async (ctx) => {
    const users = await User.find().limit(10).sort({ createdAt: -1 });
    if (!(await users).length) {
      await ctx.reply("کاربری نداری");
      return;
    }
    let message = "👤 لیست کاربران:\n\n";

    for (const user of users) {
      const username = user.username ? `@${user.username}` : "ندارد";
      const status = require("../../utils/getUserStatus")(user);
      message += `
👤 اسم: ${user.name}
آیدی: ${username}
وضعیت: ${status}
`;
    }

    await ctx.reply(message);
  });
};
