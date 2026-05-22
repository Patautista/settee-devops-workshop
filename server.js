const express = require("express");
const os = require("os");

const app = express();

const version = "v1";

app.get("/", (_, res) => {
  res.send({
    version,
    host: os.hostname(),
    time: new Date()
  });
});

app.listen(3000);