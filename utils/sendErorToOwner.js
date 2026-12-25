async function reportError(ctx, error) {
  const ownerId = process.env.OWNER_ID;

  const userId = ctx?.from?.id || "Unknown";
  const username = ctx?.from?.username
    ? `@${ctx.from.username}`
    : "بدون username";
  const name = ctx?.from?.first_name;

  const message = `
🚨 گزارش خطا

👤 کاربر: ${username}
👤 اسم کاربر: ${name}
🆔 آیدی کاربر: ${userId}

❌ خطا:
${String(error).slice(0, 2500)}
`;

  try {
    await ctx.telegram.sendMessage(ownerId, message);
  } catch (err) {
    console.error("Error reporting failed:", err.message);
  }
}

module.exports = reportError;
