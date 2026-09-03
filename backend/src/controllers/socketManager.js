import { Server } from "socket.io";

let connections = {};
let messages = {};
let timeOnline = {};

export const connectToSocket = (server) => {
  // Creates a Socket.IO server & attaches it to HTTP server for real-time communication.
  const io = new Server(server, {
    //io is a object of Socket.io server
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
      allowedHeaders: ["*"],
      credentials: true,
    },
  });

  // Socket.IO connection handler (like an event listener triggers when new users/client connects with server of socket.io)
  io.on("connection", (socket) => {
    //When a client connects to Socket.IO, the server gets a socket object representing that particular connection.
    // console.log("connected with frontend (emit,on) relation");

    socket.on("join-call", (path) => {
      // if user wanted to connect a room which is not made yet
      if (connections[path] === undefined) {
        // then this is the first user joining this call, so create a list for this call
        connections[path] = [];
      }

      connections[path].push(socket.id); // push the socket.id(user/client) to connection object

      timeOnline[socket.id] = new Date(); // when did this particular socket/user/client come online?

      for (let i = 0; i < connections[path].length; i++) {
        io.to(connections[path][i]).emit(
          "user-joined",
          socket.id,
          connections[path],
        );
      }

      if (messages[path] !== undefined) {
        for (let i = 0; i < messages[path].length; ++i) {
          io.to(socket.id).emit(
            "chat-message",
            messages[path][i].data,
            messages[path][i]["sender"],
            messages[path][i]["socket-id-sender"],
          );
        }
      }
    });

    socket.on("signal", (toId, message) => {
      io.to(toId).emit("signal", socket.id, message);
    });

    socket.on("chat-message", (data, sender) => {
      const [matchingRoom, found] = Object.entries(connections).reduce(
        ([room, isFound], [roomKey, roomValue]) => {
          if (!isFound && roomValue.includes(socket.id)) {
            return [roomKey, true];
          }
          return [room, isFound];
        },
        ["", false],
      );

      if (found === true) {
        if (messages[matchingRoom] === undefined) {
          messages[matchingRoom] = [];
        }

        messages[matchingRoom].push({
          sender: sender,
          data: data,
          "socket-id-sender": socket.id,
        });
        // console.log("message", matchingRoom, ":", sender, data);

        connections[matchingRoom].forEach((elem) => {
          io.to(elem).emit("chat-message", data, sender, socket.id);
        });
      }
    });

    socket.on("disconnect", () => {
      var diffTime = Math.abs(timeOnline[socket.id] - new Date());

      var key;

      //deep copy
      for (const [room, persons] of JSON.parse(
        JSON.stringify(Object.entries(connections)),
      )) {
        for (let i = 0; i < persons.length; ++i) {
          if (persons[i] === socket.id) {
            key = room;

            for (let j = 0; j < connections[key].length; ++j) {
              io.to(connections[key][j]).emit("user-left", socket.id);
            }

            var index = connections[key].indexOf(socket.id);

            connections[key].splice(index, 1);

            // if no one is in the room then delete the room
            if (connections[key].length === 0) {
              delete connections[key];
            }
          }
        }
      }
    });
  });

  return io;
};
