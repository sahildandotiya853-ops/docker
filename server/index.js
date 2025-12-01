import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3000;

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://localhost:3000',
];

app.use(cors({ origin: allowedOrigins, credentials: true }))

app.use(express.json())

app.get('/api/message', (req, res) => {
  res.json({message: 'Hello from server!'});
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`server on http://localhost:${PORT}`);
});




