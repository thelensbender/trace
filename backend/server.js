const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app); // wrap Express in a raw HTTP server
const io = new Server(server, {
  cors: { origin: "*" }, // allows the Next.js frontend (different port) to connect
});

const { buildRoute } = require("./routes.js");
const { createBus, createTrip, generateSpeed, tick, getRouteProgress } = require("./simulation.js");

const buses = {
  MX7JK: createBus("MX7JK", ["gateToSUB", "subToHall"]),
  UJW8I: createBus("UJW8I", ["hallToSub", "subToGate"]),
  B4AAL: createBus("B4AAL", ["gateToSUB", "subToHall"])
}

function addBus(id, segments) {
  buses[id] = createBus(id, segments);
  io.emit("busList", Object.keys(buses));
}

function deleteBus(id) {
  delete buses[id];
  io.emit("busList", Object.keys(buses));
}

const emitTick = (bus) => {
  const speed = bus.trip.status === "stopped" ? 0 : generateSpeed();

  if(bus.trip.finished) {
    if(bus.direction === "to") {
      bus.route = buildRoute(["hallToSub", "subToGate"]);
      bus.direction = "fro";
    } else if(bus.direction === "fro") {
      bus.route = buildRoute(["gateToSUB", "subToHall"]);
      bus.direction = "to";
    }
    bus.trip = createTrip(bus.route, speed);
    io.emit(`busRoute${bus.id}`, bus.route);
  }

  const pos = tick(bus.trip, 5); // simulate a 5-second tick
  const getRoute = getRouteProgress(bus.route, bus.trip.distanceTraveled, speed);
  const progress = getRoute.progress
  const eta = getRoute.eta
  bus.i++;

  return {
    tick: `Tick ${bus.i}:`,
    pos: pos,
    status: bus.trip.status,
    distance: bus.trip.distanceTraveled.toFixed(0),
    finished: bus.trip.finished,
    progress: progress,
    eta: eta,
    speed: speed
  };
}

// This fires once per client that connects.
io.on("connection", (socket) => {
  socket.emit("busList", Object.keys(buses));
  for(const key of Object.keys(buses)) {
    socket.emit(`busRoute-${buses[key].id}`, buses[key].route);
  }
  console.log("A client connected:", socket.id);

  setTimeout(() => {
    addBus("TU4EN", ["gateToSUB", "subToHall"])
  }, 34000);
  setTimeout(() => {
    deleteBus("UJW8I")
  }, 60000);

});

// Fires every 5 seconds. It sends the current location of the buses to the users
setInterval(() => {
  for(const key of Object.keys(buses)) {
    io.emit(`busUpdate-${buses[key].id}`, emitTick(buses[key]));
  }
}, 5000);

server.listen(5000, () => {
  console.log("Server running on port 5000");
});