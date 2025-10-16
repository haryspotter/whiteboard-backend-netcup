const express = require('express');
const http = require('http');
const jwt = require('jsonwebtoken');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const JWT_SECRET = process.env.JWT_SECRET || 'geheim';

wss.on('connection', (ws, req) => {
  ws.on('message', (message) => {
    try {
      const decoded = jwt.verify(message.toString(), JWT_SECRET);
      ws.send(`Verifiziert: ${decoded.sub}`);
    } catch (err) {
      ws.send('Ungültiges Token');
    }
  });
});

server.listen(process.env.PORT || 4000, () => {
  console.log('WebSocket-Server läuft');
});