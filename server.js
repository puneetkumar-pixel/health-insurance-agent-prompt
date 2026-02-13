const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/flowchart', (req, res) => {
  res.sendFile(path.join(__dirname, 'flowchart.html'));
});

app.get('/prompt', (req, res) => {
  res.sendFile(path.join(__dirname, 'prompt.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
