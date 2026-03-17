import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import ratelimiter from './middleware/rateLimiter.js';
import journalRoutes from './routes/journalRoutes.js';
import path from 'path';

const app = express();
const PORT = process.env.PORT;
const __dirname = path.resolve();

if (process.env.NODE_ENV !== 'production') {
  app.use(
    cors({
      origin: 'http://localhost:5173',
    }),
  );
}
app.use(express.json());
app.use(ratelimiter);

app.use((req, res, next) => {
  console.log(
    `New Request - Request Method: ${req.method} | Request URL: ${req.url}`,
  );
  next();
});

app.use('/api/journal', journalRoutes);

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend', 'dist', 'index.html'));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('Server is running on PORT: ', PORT);
  });
});
