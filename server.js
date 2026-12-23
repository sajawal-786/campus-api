const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Campus API running successfully' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.get('/students', (req, res) => {
  res.json({ message: 'Students API ready' });
});

app.get('/courses', (req, res) => {
  res.json({ message: 'Courses API ready' });
});

app.get('/activity', (req, res) => {
  res.json({ message: 'Activity API ready' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Campus API running on port ${PORT}`);
});
