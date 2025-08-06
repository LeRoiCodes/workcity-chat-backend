const express = require('express');
const cors = require('cors');
// const routes = require('./routes');
const authRoutes = require('./routes/auth.routes')
const userRoutes = require('./routes/user.routes');
const convoRoutes = require('./routes/conversation.routes')
const messageRoutes = require('./routes/message.routes')


const app = express();

app.use(cors());
app.use(express.json());


// app.use('/api', routes);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/conversations', convoRoutes);
app.use('/api/messages', messageRoutes);


app.get('/', (req, res) => res.send('Workcity API Running'));

module.exports = app;
