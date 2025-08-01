import express from 'express';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import connectDB from './db.js';
import usersRoutes from './routes/users.js';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());
app.use('/users', usersRoutes);
app.use(express.static('public'));

app.get('/', (req, res) => res.send('👋 Hello from the Homepage!'));

app.listen(PORT, () =>
  console.log(`🚀 Server is running on: http://localhost:${PORT}`)
);
