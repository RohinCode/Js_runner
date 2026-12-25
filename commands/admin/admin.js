const User = require("../../models/user");
const isAdmin = require("../../middlewares/isAdmin");

module.exports = (bot) => {
  bot.command("admin", isAdmin, async (ctx) => {
    await ctx.reply(
      `سلام ${ctx.from.first_name} 👋
لیست دستورات قابل استفاده‌ی ادمین‌ها👤

ارسال پیام همگانی📢
/broadcast

تغییر موقعیت کاربر👨‍💻
/userstate

نشون دادن کاربران👤
/showUsers
`,
    );
  });
};
