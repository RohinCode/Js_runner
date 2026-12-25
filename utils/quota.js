const User = require("../models/user");

async function consumeMessage(telegramId) {
  const today = getToday();

  const user = await User.findOne({ telegramId }).select("isAdmin");

  if (!user) return false;

  if (user.isAdmin) return true;

const result = await User.updateOne(
  {
    telegramId,
    $or: [
      { lastResetDate: { $ne: today } },
      { dailyExecutions: { $gt: 0 } },
    ],
  },
  [
    {
      $set: {
        dailyExecutions: {
          $cond: [
            { $ne: ["$lastResetDate", today] },
            14,
            { $subtract: ["$dailyExecutions", 1] },
          ],
        },
        lastResetDate: today,
      },
    },
  ],
  {
    updatePipeline: true,
  }
);

  return result.modifiedCount === 1;
}

function getToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const date = {};

  for (const part of parts) {
    date[part.type] = part.value;
  }

  return `${date.year}-${date.month}-${date.day}`;
}

module.exports = consumeMessage;
