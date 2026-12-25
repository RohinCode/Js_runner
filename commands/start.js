const { Markup } = require("telegraf");
module.exports = (bot) => {
  bot.start((ctx) => {
    ctx.reply(
      `به js runner خوش اومدی!
من اینجا کد جاوااسکریپت رندر می‌کنم. بهم کد بده تا من خروجی رو بهت بفرستم
چندتا قوانین هست که باید بدونی. برای خوندشون از دستور /rules استفاده کن`,
      Markup.inlineKeyboard([
        [Markup.button.callback("من کی هستم؟👨‍💻", "about")],
        [Markup.button.callback("چنل و بات‌های من", "channel")],
      ]),
    );
  });

  bot.action("channel", async (ctx) => {
    // await ctx.answerCbQuery();

    await ctx.editMessageText(
      `چنل‌ها و ربات‌های من🫴
1: تو چنل در مورد برنامه نویسی فعالیت می‌کنم و اگه پروژه‌ی قابل ارائه‌ای داشته باشم اینجا آپلود می‌کنم
2: اگر لینک هر ویدیویی که در پیام رسان‌های مختلفی آپلود شده رو به ربات دانلودر بفرستی برات دانلود می‌کنه
4: برای ارتباط با من و یا ارتباط با هوش مصنوعی از ربات اصلیم استفاده کن`,
      Markup.inlineKeyboard([
        [Markup.button.url("چنل", "https://t.me/RohinCode")],
        [
          Markup.button.url("ربات دانلودر", "https://t.me/DownloadRohinbot"),
          Markup.button.url("ربات اصلی", "https://t.me/RohinCodeBot"),
        ],
        [Markup.button.callback("برگشت🔙", "back")],
      ]),
    );
  });

  bot.action("about", async (ctx) => {
    // await ctx.answerCbQuery();

    await ctx.editMessageText(
      `من امیرم. تو دنیای برنامه‌نویسی خودم رو روهین می‌نامم. به معنی روشنایی
یه برنامه نویسم

مهارت‌هام🛠:

HTML | CSS | JavaScript | React | Node.js | Express | Telegraf | MongoDB | Python
`,
      Markup.inlineKeyboard([
        [
          Markup.button.url("گیت‌هاب من", "https://github.com/RohinCode"),
          Markup.button.url("اینستای من", "https://instagram.com/RohinCode"),
        ],
        [Markup.button.callback("برگشت🔙", "back")],
      ]),
    );
  });

  bot.action("back", async (ctx) => {
    // await ctx.answerCbQuery();

    await ctx.editMessageText(
      `به js runner خوش اومدی!
من اینجا کد جاوااسکریپت رندر می‌کنم. بهم کد بده تا من خروجی رو بهت بفرستم
        `,
      Markup.inlineKeyboard([
        [Markup.button.callback("من کی هستم؟👨‍💻", "about")],
        [Markup.button.callback("چنل و بات‌های من", "channel")],
      ]),
    );
  });
};
