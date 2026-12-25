module.exports = (bot) => {
  require("./showUsers")(bot);
  require("./admin")(bot);
  require("./owner")(bot);
  const { registerBroadcastHandler } = require("./broadcast");
  const { registerUserStateHandlers } = require("./userManagement");
  registerBroadcastHandler(bot);
  registerUserStateHandlers(bot);
};
