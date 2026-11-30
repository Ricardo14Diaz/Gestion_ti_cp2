const express = require('express');
const { loadConfig } = require('./features');

function createApp(variant) {
  const config = loadConfig(variant);
  const app = express();
  app.use(express.json());

  const productos = [{ id: 1, nombre: 'Laptop', precio: 800 }];
  const ventas = [];

  // Características obligatorias (ambas variantes)
  app.get('/', (req, res) => res.json({ variant: config.variant, features: config.features }));
  app.get('/productos', (req, res) => res.json(productos));
  app.post('/ventas', (req, res) => {
    const venta = { id: ventas.length + 1, ...req.body };
    ventas.push(venta);
    res.status(201).json(venta);
  });

  // Características opcionales (solo Premium)
  if (config.features.reportes) {
    app.get('/reportes', (req, res) => res.json({ totalVentas: ventas.length }));
  }
  if (config.features.descuentos) {
    app.post('/descuentos', (req, res) => {
      const { precio, porcentaje } = req.body;
      res.json({ precioFinal: precio - (precio * porcentaje) / 100 });
    });
  }
  if (config.features.exportacion) {
    app.get('/exportar', (req, res) => res.type('text/csv').send('id,total\n'));
  }

  return app;
}

module.exports = createApp;