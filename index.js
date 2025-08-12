const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware para servir archivos estáticos
app.use(express.static('public'));

// Página principal con botones
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/beisbol', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'beisbol.html'));
});

app.get('/formula1', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'formula1.html'));
});

app.get('/basketbol', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'basketbol.html'));
});

app.get('/futbol', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'futbol.html'));
});

app.get('/boxeo', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'boxeo.html'));
});

app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});

