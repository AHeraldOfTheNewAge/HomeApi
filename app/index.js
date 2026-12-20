require('dotenv').config();

const express = require('express');
const app = express();

app.use(express.json());

app.get('/uptime', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.listen(3000, '0.0.0.0', () => console.log('homeApi running on :3000'));
