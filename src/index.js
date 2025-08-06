const express = require('express');
const cors = require('cors');
// const routes = require('./routes');
const authRoutes = require('./routes/auth.routes')
const userRoutes = require('./routes/user.routes');


const app = express();

app.use(cors());
app.use(express.json());


// app.use('/api', routes);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);


app.get('/', (req, res) => res.send('Workcity API Running'));

module.exports = app;
