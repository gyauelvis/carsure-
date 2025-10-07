import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import bodyParser from 'body-parser';
import TransferOwnershipRouter from './app/routes/ownership-transfer'
import DashboardRouter from './app/routes/dashboard';
import { DashboardModel } from './app/model/dashboard';

dotenv.config();
const app = express();

const PORT = process.env.PORT || 64012;

const newModel = new DashboardModel();

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/transfer-ownership', TransferOwnershipRouter);
app.use('/dashboard', DashboardRouter);


(async function () {
  console.log(await newModel.dvlaDashboard());
})();

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});