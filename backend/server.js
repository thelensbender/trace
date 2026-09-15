const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app); // wrap Express in a raw HTTP server
const io = new Server(server, {
  cors: { origin: "*" }, // allows the Next.js frontend (different port) to connect
});

const { buildRoute } = require("./routes.js");
const { createTrip, tick } = require("./simulation.js");

let i = 0
const route = buildRoute(["gateToSUB", "subToHall"]);
const trip = createTrip(route, 8); // 8 m/s

const emitTick = () => {
  const pos = tick(trip, 5); // simulate a 5-second tick
  i++;
  return {
    tick: `Tick ${i + 1}:`,
    pos: pos,
    status: trip.status,
    distance: trip.distanceTraveled.toFixed(1)
  };
}

// This fires once per client that connects.
io.on("connection", (socket) => {
  socket.emit("busRoute", route);
  console.log("A client connected:", socket.id);
});

// Fires every 5 seconds. It sends the current location of the bus to the users
setInterval(() => {
  io.emit("busUpdate", emitTick())
}, 5000);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});