const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 });
const { distanceBetween } = require('./geocoding');

// Road distance multiplier vs straight-line (urban SP average)
const ROAD_FACTOR = 1.35;

// Average speeds (km/h) by mode in São Paulo traffic
const SPEEDS = {
  driving: 24,   // urban SP average with traffic
  walking: 5,
  cycling: 14,
};

async function tryOSRM(origin, destination, mode) {
  try {
    const axios = require('axios');
    const OSRM_URL = process.env.OSRM_BASE_URL || 'http://router.project-osrm.org';
    const profile = mode === 'walking' ? 'foot' : 'driving';
    const url = `${OSRM_URL}/route/v1/${profile}/${origin.lng},${origin.lat};${destination.lng},${destination.lat}`;
    const response = await axios.get(url, {
      params: { overview: 'false', steps: 'false' },
      timeout: 6000,
    });
    if (response.data.code === 'Ok' && response.data.routes.length) {
      const route = response.data.routes[0];
      return {
        distanceKm: Math.round((route.distance / 1000) * 100) / 100,
        durationMin: Math.round((route.duration / 60) * 10) / 10,
        mode,
        estimated: false,
      };
    }
  } catch {
    // OSRM unavailable — use formula fallback below
  }
  return null;
}

async function getRoute(origin, destination, mode = 'driving') {
  const cacheKey = `route:${mode}:${origin.lat.toFixed(4)},${origin.lng.toFixed(4)}:${destination.lat.toFixed(4)},${destination.lng.toFixed(4)}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  // Try OSRM first if network is available
  const osrm = await tryOSRM(origin, destination, mode);
  if (osrm) {
    cache.set(cacheKey, osrm);
    return osrm;
  }

  // Fallback: Haversine + road factor
  const straightLine = distanceBetween(origin, destination);
  const factor = mode === 'walking' ? 1.2 : ROAD_FACTOR;
  const speed = SPEEDS[mode] || SPEEDS.driving;
  const distanceKm = Math.round(straightLine * factor * 100) / 100;
  const durationMin = Math.round((distanceKm / speed) * 60 * 10) / 10;

  const result = { distanceKm, durationMin, mode, estimated: true };
  cache.set(cacheKey, result);
  return result;
}

module.exports = { getRoute };
