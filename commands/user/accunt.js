const User = require("../../models/user");
const getUserStatus = require("../../utils/getUserStatus");

module.exports = (bot) => {
  bot.command("myaccount", async (ctx) => {
    const user = await User.findOne({
      telegramId: ctx.from.id,
    });

    if (!user) {
      return ctx.reply("حساب کاربری شما پیدا نشد!");
    }

    const isAdmin = user.isAdmin;

    const accountInfo = `
👤 حساب کاربری ${user.name}

🆔 شناسه: ${user.telegramId}
📛 نام کاربری: ${user.username ? `@${user.username}` : "ندارد"}

📊 وضعیت: ${getUserStatus(user)}
${
  isAdmin
    ? "♾️ سهمیه: نامحدود"
    : `⚡ سهمیه باقی‌مانده: ${user.dailyExecutions} از 15`
}

📅 تاریخ عضویت: ${user.createdAt.toLocaleDateString("fa-IR")}
`;

    return ctx.reply(accountInfo);
  });
};
