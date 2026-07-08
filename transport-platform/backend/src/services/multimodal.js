const { getUberOptions } = require('./uber');
const { getNinetyNineOptions } = require('./ninetynine');
const { getLalamoveOptions } = require('./lalamove');
const { getLoggiOptions } = require('./loggi');
const { getPublicTransitOptions, findNearestStation, METRO_STATIONS, CPTM_STATIONS } = require('./publicTransit');
const { calculatePrice, priceRange, durationRange } = require('../utils/pricing');
const { distanceBetween } = require('./geocoding');
const { getRoute } = require('./routing');

const SP_FARE = 4.40;
const SURGE = parseFloat(process.env.SURGE_MULTIPLIER || '1.0');

function walkingTime(distanceKm) {
  return Math.round((distanceKm / 5) * 60);
}

async function getMultimodalOptions(origin, destination, route, serviceType) {
  if (serviceType === 'delivery') return [];

  const options = [];

  // Option: UberX to metro + metro ride
  const nearOriginMetro = findNearestStation(origin, METRO_STATIONS, 5.0);
  const nearDestStation = findNearestStation(destination, [...METRO_STATIONS, ...CPTM_STATIONS], 3.0);

  if (nearOriginMetro && nearDestStation) {
    const stationCoords = { lat: nearOriginMetro.lat, lng: nearOriginMetro.lng };
    const rideToStation = await getRoute(origin, stationCoords).catch(() => ({
      distanceKm: nearOriginMetro.distanceKm * 1.3,
      durationMin: Math.round(nearOriginMetro.distanceKm * 1.3 / 25 * 60),
    }));

    const uberToMetroPrice = calculatePrice(3.50, 1.80, 0.35,
      rideToStation.distanceKm, rideToStation.durationMin, 8.00, SURGE);
    const waitUber = 5;

    const metroRideMin = Math.round(distanceBetween(
      { lat: nearOriginMetro.lat, lng: nearOriginMetro.lng },
      { lat: nearDestStation.lat, lng: nearDestStation.lng }
    ) / 40 * 60);
    const walkFromStationMin = walkingTime(nearDestStation.distanceKm);

    const totalMin = waitUber + rideToStation.durationMin + 5 + metroRideMin + walkFromStationMin;
    const totalCost = uberToMetroPrice + SP_FARE;

    options.push({
      id: 'uber-metro',
      provider: 'Multimodal',
      name: `UberX + Metrô (${nearOriginMetro.name})`,
      category: 'passenger',
      logo: 'multimodal',
      estimatedCost: priceRange(totalCost, 0.15),
      estimatedDuration: durationRange(totalMin, 0.2),
      waitTimeMin: waitUber,
      features: ['garage-stop'],
      isMultimodal: true,
      convenienceScore: 6,
      bookingUrl: 'https://m.uber.com/',
      segments: [
        { mode: 'car', description: `UberX até ${nearOriginMetro.name}`, durationMin: Math.round(waitUber + rideToStation.durationMin), costBRL: Math.round(uberToMetroPrice * 100) / 100 },
        { mode: 'metro', description: `Metrô ${nearOriginMetro.line}: ${nearOriginMetro.name} → ${nearDestStation.name}`, durationMin: metroRideMin + 5, costBRL: SP_FARE },
        { mode: 'walk', description: `Caminhada final (${nearDestStation.distanceKm}km)`, durationMin: walkFromStationMin, costBRL: 0 },
      ],
    });

    // Option: Walk to metro + metro (if walking distance is feasible <20 min)
    const walkToStationMin = walkingTime(nearOriginMetro.distanceKm);
    if (walkToStationMin <= 20) {
      const totalMinWalk = walkToStationMin + 5 + metroRideMin + walkFromStationMin;

      options.push({
        id: 'walk-metro',
        provider: 'Multimodal',
        name: `Caminhada + Metrô (${nearOriginMetro.name})`,
        category: 'passenger',
        logo: 'multimodal',
        estimatedCost: { min: SP_FARE, max: SP_FARE, avg: SP_FARE, currency: 'BRL' },
        estimatedDuration: durationRange(totalMinWalk, 0.15),
        waitTimeMin: 5,
        features: [],
        isMultimodal: true,
        convenienceScore: 4,
        bookingUrl: 'http://www.metro.sp.gov.br/',
        segments: [
          { mode: 'walk', description: `Caminhada até ${nearOriginMetro.name} (${nearOriginMetro.distanceKm}km)`, durationMin: walkToStationMin, costBRL: 0 },
          { mode: 'metro', description: `Metrô ${nearOriginMetro.line}: ${nearOriginMetro.name} → ${nearDestStation.name}`, durationMin: metroRideMin + 5, costBRL: SP_FARE },
          { mode: 'walk', description: `Caminhada final (${nearDestStation.distanceKm}km)`, durationMin: walkFromStationMin, costBRL: 0 },
        ],
      });
    }
  }

  return options;
}

async function getAllOptions(origin, destination, route, serviceType, preferences) {
  const { distanceKm, durationMin } = route;
  const itemSize = preferences?.itemSize || null;

  const [
    uberOpts,
    nnOpts,
    lalamoveOpts,
    loggiOpts,
    publicOpts,
    multiOpts,
  ] = await Promise.all([
    Promise.resolve(getUberOptions(distanceKm, durationMin, serviceType)),
    Promise.resolve(getNinetyNineOptions(distanceKm, durationMin, serviceType)),
    serviceType !== 'passenger' ? Promise.resolve(getLalamoveOptions(distanceKm, durationMin, itemSize)) : Promise.resolve([]),
    serviceType !== 'passenger' ? Promise.resolve(getLoggiOptions(distanceKm, durationMin, itemSize)) : Promise.resolve([]),
    getPublicTransitOptions(origin, destination, serviceType),
    getMultimodalOptions(origin, destination, route, serviceType),
  ]);

  return [...uberOpts, ...nnOpts, ...lalamoveOpts, ...loggiOpts, ...publicOpts, ...multiOpts];
}

module.exports = { getAllOptions };
