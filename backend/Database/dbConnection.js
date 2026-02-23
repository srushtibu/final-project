const mongoose = require("mongoose");

const mongoURL = "mongodb://localhost:27017/BCAQuickBite";

function ConnectDB() {
  mongoose
    .connect(mongoURL)
    .then(function () {
      console.log("MongoDB Database Connected Successfully");
    })
    .catch(function (error) {
      console.log("Database Connection Failed", error);
    });
}

module.exports = ConnectDB;
