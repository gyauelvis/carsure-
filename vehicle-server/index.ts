import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { json } from 'body-parser';
import ownerRouter from './app/routes/owner.routes';
import vehicleRouter from './app/routes/vehicle.routes';
import importationRouter from './app/routes/importation.routes';
import dashboardRouter from './app/routes/dashboard.routes';
import theftRouter from './app/routes/theft.routes';


dotenv.config();
const app = express();

const PORT = process.env.PORT || 5010;

app.use(cors());
app.use(json());



app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use('/vehicle', vehicleRouter)
app.use('/owner', ownerRouter);
app.use('/importation', importationRouter)
app.use('/dashboard', dashboardRouter);
app.use('/theft', theftRouter);

// (async function () {
//   try {
//     await createCustomsOfficerUser('gyauelvis@gmail.com', 'K7WtdL@FVx@giZH', {
//       name: "Elvis Gyau",
//       role: "Admin",
//       user_name: "johndoe",
//       phone: "0593353124",
//       email: "gyauelvis@gmail.com",
//       stakeholder: "dvla",
//       badge_number: "12345",
//       isActive: "true"
//     });
//     console.log("Customs officer user created successfully.");
//   } catch (error) {
//     console.error("Error creating customs officer user:", error);
//   }
// })();


// (async function () {
//   const allReports = await theftModel.getAllTheftReports();
//   console.log(allReports)
// })()

app.get('/', (req, res) => {
  res.type('text/html').send(`
    <html>
      <head>
        <title>Vehicle Management System API</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; line-height: 1.6; }
          h1 { color: #333; }
          code { background: #f4f4f4; padding: 2px 6px; border-radius: 4px; }
        </style>
      </head>
      <body>
        <h1>Carsure</h1>
        <p>Welcome! Below are the available API endpoints:</p>

        <h2>/vehicle</h2>
        <ul>
          <li><code>POST /vehicle</code> – Create a new vehicle</li>
          <li><code>GET /vehicle/:vin</code> – Get a vehicle by VIN</li>
          <li><code>PUT /vehicle/:vin</code> – Update a vehicle by VIN</li>
          <li><code>DELETE /vehicle/:vin</code> – Delete a vehicle by VIN</li>
          <li><code>GET /vehicle</code> – Get all vehicles</li>
        </ul>

        <h2>/owner</h2>
        <ul>
          <li><code>POST /owner</code> – Create a new owner</li>
          <li><code>GET /owner/:id</code> – Get owner by ID</li>
          <li><code>PUT /owner/:id</code> – Update owner by ID</li>
          <li><code>DELETE /owner/:id</code> – Delete owner by ID</li>
          <li><code>GET /owner</code> – Get all owners</li>
        </ul>

        <h2>/importation</h2>
        <ul>
          <li><code>POST /importation</code> – Create an importation record</li>
          <li><code>GET /importation/:id</code> – Get importation by ID</li>
          <li><code>PUT /importation/:id</code> – Update importation by ID</li>
          <li><code>DELETE /importation/:id</code> – Delete importation by ID</li>
          <li><code>GET /importation</code> – Get all importation records</li>
        </ul>

        <p>Made with ❤️</p>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});