import express from 'express';
import { connectDB } from './dbConnection.js';
import cors from 'cors';
import dotenv from 'dotenv';
import memberRoutes from './Routes/memberRoutes.js';
import reportRoutes from './Routes/reportRoutes.js'; // add this
import userRoutes from './Routes/userRoutes.js'


dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/members', memberRoutes);
app.use('/api/reports', reportRoutes); // mount the router here
app.use("/api/auth", userRoutes);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
