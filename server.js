'use strict';

const path = require('node:path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = __dirname;

app.disable('x-powered-by');

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.use('/assets', express.static(path.join(ROOT_DIR, 'assets'), { maxAge: '7d' }));
app.use('/css', express.static(path.join(ROOT_DIR, 'css'), { maxAge: '1d' }));
app.use('/js', express.static(path.join(ROOT_DIR, 'js'), { maxAge: '1d' }));

app.get('/favicon.svg', (req, res) => {
  res.sendFile(path.join(ROOT_DIR, 'favicon.svg'));
});

app.get(['/', '/index.html'], (req, res) => {
  res.sendFile(path.join(ROOT_DIR, 'index.html'));
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use((req, res) => {
  res.status(404).type('text/plain; charset=utf-8').send('Recurso no encontrado');
});

app.use((err, req, res, next) => {
  console.error('Error en servidor ATLAS:', err);
  if (res.headersSent) {
    next(err);
    return;
  }
  res.status(500).type('text/plain; charset=utf-8').send('Error interno del servidor');
});

const server = app.listen(PORT, HOST, () => {
  console.log(`ATLAS escuchando en http://${HOST}:${PORT}`);
});

function shutdown() {
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
