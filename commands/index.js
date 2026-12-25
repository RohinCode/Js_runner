module.exports = (bot) => {
  require("./start")(bot);
  require("./help")(bot);
  require("./rules")(bot);
  require("./admin/index")(bot);
  require("./user/index")(bot);

  require("./onText")(bot);
};
