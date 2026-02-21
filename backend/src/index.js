import 'dotenv/config'; 
import express from 'express';
import cors from 'cors';
import connectDB from './db.js';
const app = express();
const PORT = process.env.PORT || 3001;
connectDB();
app.use(cors());
app.use(express.json());
import authRoutes from './routes/auth.js';
import todoRoutes from './routes/todos.js';
import aiRoutes from './routes/ai.js';
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);
app.use('/api/ai', aiRoutes);
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
 