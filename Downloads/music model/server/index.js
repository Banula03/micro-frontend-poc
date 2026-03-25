const express = require('express');
const cors = require('cors');
const { PORT } = require('./src/config/env');
const connectDB = require('./src/config/db');
const musicRoutes = require('./src/routes/musicRoutes');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Main Music API Routes
app.use('/api', musicRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
