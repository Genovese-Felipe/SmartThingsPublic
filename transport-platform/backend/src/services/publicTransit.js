const axios = require('axios');
const { durationRange } = require('../utils/pricing');

const SP_FARE = 4.40;
const SPTRANS_BASE = 'http://api.olhovivo.sptrans.com.br/v2.1';

// Known metro stations near common SP neighborhoods
const METRO_STATIONS = [
  { name: 'Ana Rosa', line: '2-Verde', lat: -23.5935, lng: -46.6382, neighborhood: 'Paraíso/Cambuci' },
  { name: 'Paraíso', line: '2-Verde/1-Azul', lat: -23.5892, lng: -46.6373, neighborhood: 'Paraíso' },
  { name: 'São Joaquim', line: '1-Azul', lat: -23.5828, lng: -46.6337, neighborhood: 'Liberdade' },
  { name: 'Brigadeiro', line: '2-Verde', lat: -23.5816, lng: -46.6486, neighborhood: 'Bela Vista' },
  { name: 'Trianon-MASP', line: '2-Verde', lat: -23.5616, lng: -46.6561, neighborhood: 'Jardins' },
  { name: 'Vila Prudente', line: '2-Verde', lat: -23.5897, lng: -46.5813, neighborhood: 'Vila Prudente' },
  { name: 'Alto do Ipiranga', line: '2-Verde', lat: -23.5897, lng: -46.6006, neighborhood: 'Ipiranga' },
  { name: 'Santos-Imigrantes', line: '2-Verde', lat: -23.5921, lng: -46.5982, neighborhood: 'Santos' },
  { name: 'Sacomã', line: '2-Verde', lat: -23.6071, lng: -46.5893, neighborhood: 'Sacomã' },
];

const CPTM_STATIONS = [
  { name: 'Prefeito Saladino', line: '10-Turquesa', lat: -23.6356, lng: -46.5444, neighborhood: 'São Caetano do Sul' },
  { name: 'São Caetano', line: '10-Turquesa', lat: -23.6226, lng: -46.5532, neighborhood: 'São Caetano do Sul' },
  { name: 'Utinga', line: '10-Turquesa', lat: -23.6612, lng: -46.5436, neighborhood: 'Santo André' },
  { name: 'Ipiranga', line: '10-Turquesa', lat: -23.5913, lng: -46.6039, neighborhood: 'Ipiranga/SP' },
];

const { distanceBetween } = require('./geocoding');

function walkingTime(distanceKm) {
  return Math.round((distanceKm / 5) * 60);
}

function findNearestStation(coords, stations, maxDistanceKm = 3.0) {
  let nearest = null;
  let minDist = Infinity;

  for (const station of stations) {
    const dist = distanceBetween(coords, { lat: station.lat, lng: station.lng });
    if (dist < minDist && dist <= maxDistanceKm) {
      minDist = dist;
      nearest = { ...station, distanceKm: Math.round(dist * 100) / 100 };
    }
  }
  return nearest;
}

async function getPublicTransitOptions(origin, destination, serviceType) {
  if (serviceType === 'delivery') return [];

  const options = [];

  // Option 1: Bus only (SPTrans)
  const busDurationMin = Math.round(distanceBetween(origin, destination) * 60 / 18 + 10);
  options.push({
    id: 'sptrans-bus',
    provider: 'SPTrans',
    name: 'Ônibus Municipal',
    category: 'passenger',
    logo: 'sptrans',
    estimatedCost: { min: SP_FARE, max: SP_FARE, avg: SP_FARE, currency: 'BRL' },
    estimatedDuration: durationRange(busDurationMin, 0.25),
    waitTimeMin: 8,
    features: [],
    isMultimodal: false,
    convenienceScore: 4,
    bookingUrl: 'https://www.sptrans.com.br/',
    segments: [{
      mode: 'bus',
      description: 'Ônibus SPTrans',
      durationMin: busDurationMin,
      costBRL: SP_FARE,
    }],
  });

  // Option 2: Metro (if nearby stations exist)
  const nearOriginMetro = findNearestStation(origin, METRO_STATIONS);
  const nearDestMetro = findNearestStation(destination, [...METRO_STATIONS, ...CPTM_STATIONS]);

  if (nearOriginMetro && nearDestMetro) {
    const walkToMetroMin = walkingTime(nearOriginMetro.distanceKm);
    const rideMin = Math.round(distanceBetween(
      { lat: nearOriginMetro.lat, lng: nearOriginMetro.lng },
      { lat: nearDestMetro.lat, lng: nearDestMetro.lng }
    ) * 60 / 40);
    const walkFromMetroMin = walkingTime(nearDestMetro.distanceKm);
    const totalMin = walkToMetroMin + 5 + rideMin + walkFromMetroMin;

    const isIntegrated = nearOriginMetro.line !== nearDestMetro.line;
    const fare = isIntegrated ? SP_FARE : SP_FARE;

    options.push({
      id: 'metro-only',
      provider: 'Metrô SP',
      name: `Metrô Linha ${nearOriginMetro.line}`,
      category: 'passenger',
      logo: 'metro',
      estimatedCost: { min: fare, max: fare, avg: fare, currency: 'BRL' },
      estimatedDuration: durationRange(totalMin, 0.15),
      waitTimeMin: 5,
      features: [],
      isMultimodal: false,
      convenienceScore: 5,
      bookingUrl: 'http://www.metro.sp.gov.br/',
      nearestOriginStation: nearOriginMetro.name,
      nearestDestStation: nearDestMetro.name,
      segments: [
        { mode: 'walk', description: `Caminhada até ${nearOriginMetro.name} (${nearOriginMetro.distanceKm}km)`, durationMin: walkToMetroMin, costBRL: 0 },
        { mode: 'metro', description: `Metrô Linha ${nearOriginMetro.line}: ${nearOriginMetro.name} → ${nearDestMetro.name}`, durationMin: rideMin + 5, costBRL: fare },
        { mode: 'walk', description: `Caminhada do ${nearDestMetro.name} (${nearDestMetro.distanceKm}km)`, durationMin: walkFromMetroMin, costBRL: 0 },
      ],
    });
  }

  // Option 3: Bus + Metro (integrated fare)
  if (nearDestMetro) {
    const busToMetroMin = Math.round(distanceBetween(origin, { lat: nearDestMetro.lat, lng: nearDestMetro.lng }) * 60 / 18 + 8);
    const walkMin = walkingTime(nearDestMetro.distanceKm);
    const totalMin = busToMetroMin + walkMin;

    options.push({
      id: 'bus-metro',
      provider: 'SPTrans + Metrô',
      name: 'Ônibus + Metrô (Integrado)',
      category: 'passenger',
      logo: 'metro',
      estimatedCost: { min: SP_FARE, max: SP_FARE * 2, avg: SP_FARE * 1.5, currency: 'BRL' },
      estimatedDuration: durationRange(totalMin, 0.2),
      waitTimeMin: 8,
      features: [],
      isMultimodal: true,
      convenienceScore: 5,
      bookingUrl: 'https://www.sptrans.com.br/',
      segments: [
        { mode: 'bus', description: 'Ônibus SPTrans', durationMin: busToMetroMin, costBRL: SP_FARE },
        { mode: 'metro', description: `Metrô até ${nearDestMetro.name}`, durationMin: walkMin + 10, costBRL: 0 },
      ],
    });
  }

  return options;
}

module.exports = { getPublicTransitOptions, findNearestStation, METRO_STATIONS, CPTM_STATIONS };
