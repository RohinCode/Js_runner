const User = require("../models/user");
module.exports = async (ctx) => {
  try {
    await User.findOneAndUpdate(
      { telegramId: ctx.from.id },
      {
        $set: {
          username: ctx.from.username,
          name: ctx.from.first_name,
        },
      },
      {
        upsert: true,
        returnDocument:"after",
        setDefaultsOnInsert: true,
      },
    );
  } catch (error) {
    console.error("Create User Error:", error);
  }
};
