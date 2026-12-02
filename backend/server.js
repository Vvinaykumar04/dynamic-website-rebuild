const errorMiddleware = require('./middleware/errorMiddleware');
const notFoundMiddleware = require('./middleware/notFoundMiddleware');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/db');
const healthRoutes = require('./routes/healthRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);

// Server
const PORT = process.env.PORT || 5000;

// Not Found Middleware
app.use(notFoundMiddleware);

// Error Handling Middleware
app.use(errorMiddleware);

app.listen(PORT, () => {
    console.log(`Public API running on http://localhost:${PORT}`);
});

// MySQL Connection Test
testConnection();
