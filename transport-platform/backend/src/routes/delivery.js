const express = require('express');
const router = express.Router();
const { geocode } = require('../services/geocoding');
const { getRoute } = require('../services/routing');
const { getAllOptions } = require('../services/multimodal');
const { applyFilters, sortOptions } = require('../utils/filters');

router.post('/', async (req, res, next) => {
  try {
    const { origin, destination, itemSize = 'small', preferences = {} } = req.body;

    if (!origin || !destination) {
      return res.status(400).json({ error: 'origin e destination são obrigatórios.' });
    }

    const validSizes = ['small', 'medium', 'large'];
    if (!validSizes.includes(itemSize)) {
      return res.status(400).json({ error: `itemSize deve ser: ${validSizes.join(', ')}` });
    }

    const [originCoords, destCoords] = await Promise.all([
      geocode(origin),
      geocode(destination),
    ]);

    const route = await getRoute(originCoords, destCoords);

    const deliveryPrefs = { ...preferences, itemSize };
    const allOptions = await getAllOptions(originCoords, destCoords, route, 'delivery', deliveryPrefs);

    const filtered = applyFilters(allOptions, deliveryPrefs);
    const sorted = sortOptions(filtered, preferences.prioritize || 'cost');

    if (sorted.length > 0) sorted[0].badge = 'Melhor Preço';
    const fastest = [...sorted].sort((a, b) => a.estimatedDuration.avg - b.estimatedDuration.avg);
    if (fastest.length > 0 && fastest[0].id !== sorted[0]?.id) fastest[0].badge = 'Mais Rápido';

    res.json({
      origin: { address: origin, coords: originCoords },
      destination: { address: destination, coords: destCoords },
      itemSize,
      route: {
        distanceKm: route.distanceKm,
        durationMin: route.durationMin,
      },
      total: sorted.length,
      routes: sorted,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
