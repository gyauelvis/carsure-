import express from 'express';

const app = express();
const PORT = 5011;

// Minimal logging
app.use((req, res, next) => {
    console.log(`REQUEST: ${req.method} ${req.originalUrl}`);
    next();
});

// Single test route
app.post('/vehicle/image/test', (req, res) => {
    console.log("🎯 ROUTE HIT!");
    res.json({ message: "It works!" });
});

app.listen(PORT, () => {
    console.log(`Debug server running on port ${PORT}`);
});