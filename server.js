require('dotenv').config();
const app = require('./src/index');
const http = require('http');
const { Server } = require('socket.io');
const setupSocket = require('./src/config/socket');
// const connectDB = require('./config/db');

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

const PORT = process.env.PORT || 5000;

// connectDB();

setupSocket(io)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
