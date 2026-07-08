const express = require('express');
const router = express.Router();
const { geocode } = require('../services/geocoding');
const { getRoute } = require('../services/routing');
const { getAllOptions } = require('../services/multimodal');
const { applyFilters, sortOptions } = require('../utils/filters');

router.post('/', async (req, res, next) => {
  try {
    const { origin, destination, serviceType = 'both', preferences = {} } = req.body;

    if (!origin || !destination) {
      return res.status(400).json({ error: 'origin e destination são obrigatórios.' });
    }

    const [originCoords, destCoords] = await Promise.all([
      geocode(origin),
      geocode(destination),
    ]);

    const route = await getRoute(originCoords, destCoords);

    const allOptions = await getAllOptions(originCoords, destCoords, route, serviceType, preferences);

    const filtered = applyFilters(allOptions, preferences);
    const sorted = sortOptions(filtered, preferences.prioritize || 'cost');

    // Tag top results
    if (sorted.length > 0) sorted[0].badge = 'Melhor Preço';
    const fastest = [...sorted].sort((a, b) => a.estimatedDuration.avg - b.estimatedDuration.avg);
    if (fastest.length > 0 && fastest[0].id !== sorted[0]?.id) fastest[0].badge = 'Mais Rápido';

    res.json({
      origin: { address: origin, coords: originCoords },
      destination: { address: destination, coords: destCoords },
      route: {
        distanceKm: route.distanceKm,
        durationMin: route.durationMin,
        estimated: route.estimated || false,
      },
      total: sorted.length,
      routes: sorted,
    });
  } catch (err) {
    next(err);
  }
});

// Quick geocode endpoint for the frontend autocomplete
router.post('/geocode', async (req, res, next) => {
  try {
    const { address } = req.body;
    if (!address) return res.status(400).json({ error: 'address é obrigatório.' });
    const result = await geocode(address);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
