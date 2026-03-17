import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import ratelimiter from './middleware/rateLimiter.js';
import journalRoutes from './routes/journalRoutes.js';

const app = express();
const PORT = process.env.PORT;

app.use(
  cors({
    origin: 'http://localhost:5173',
  }),
);
app.use(express.json());
app.use(ratelimiter);

app.use((req, res, next) => {
  console.log(
    `New Request - Request Method: ${req.method} | Request URL: ${req.url}`,
  );
  next();
});

app.use('/api/journal', journalRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('Server is running on PORT: ', PORT);
  });
});
