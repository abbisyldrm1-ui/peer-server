const { PeerServer } = require("peer")

const peerServer = PeerServer({
  port: process.env.PORT || 10000,
  path: "/",
})

console.log("PeerJS server aktif")