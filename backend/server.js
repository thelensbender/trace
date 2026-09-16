const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app); // wrap Express in a raw HTTP server
const io = new Server(server, {
  cors: { origin: "*" }, // allows the Next.js frontend (different port) to connect
});

const { buildRoute } = require("./routes.js");
const { createTrip, tick, getRouteProgress } = require("./simulation.js");

let i = 0
let route = buildRoute(["gateToSUB", "subToHall"]);
let direction = "to";
let trip = createTrip(route, 8);

const emitTick = () => {

  if(trip.finished) {
    if(direction === "to") {
      route = buildRoute(["hallToSub", "subToGate"]);
      direction = "fro";
    } else if(direction === "fro") {
      route = buildRoute(["gateToSUB", "subToHall"]);
      direction = "to";
    }
    io.emit("busRoute", route);
    trip = createTrip(route, 8)
  }

  const pos = tick(trip, 5); // simulate a 5-second tick
  const progress = getRouteProgress(route, trip.distanceTraveled)
  i++;

  return {
    tick: `Tick ${i}:`,
    pos: pos,
    status: trip.status,
    distance: trip.distanceTraveled.toFixed(1),
    finished: trip.finished,
    progress: progress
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