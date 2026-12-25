const mongoose = require("mongoose");

module.exports = async function () {
  mongoose
    .connect(process.env.MONGO_DB)
    .then(() => console.log("connected to mongoDB"))
    .catch(() => console.log("could not connect to mongoDB"));
};
