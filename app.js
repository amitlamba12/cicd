const express = require("express");
const app = express();
const router = require("./routes");
require("./models/index");
const SMTPServer = require("smtp-server").SMTPServer;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/", router);

app.get("/server-check", (req, res) => {
  return res.status(201).json({ message: "Server is runing properly" });
});

const server = new SMTPServer({
  // Options
  onData(stream, session, callback) {
    let data = "";
    stream.on("data", (chunk) => {
      data += chunk;
    });
    stream.on("end", () => {
      // Process received email data
      console.log("Received email:", data);
      // For testing purposes, you could parse the email and process it as needed
      callback();
    });
  },
});

// app.listen(4000, () => {
//   console.log("Server is started Port:4000");
// });

server.listen(1025, "127.0.0.1", () => {
  console.log("SMTP server is running on port 1025");
});
