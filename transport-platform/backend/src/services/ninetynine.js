const { calculatePrice, priceRange, durationRange } = require('../utils/pricing');

const SURGE = parseFloat(process.env.SURGE_MULTIPLIER || '1.0');

const NINETYNINE_SERVICES = [
  {
    id: '99pop',
    provider: '99',
    name: '99Pop',
    category: 'passenger',
    base: 3.00,
    rateKm: 1.70,
    rateMin: 0.30,
    minFare: 7.00,
    waitTimeMin: 6,
    features: ['garage-stop'],
    maxPassengers: 4,
    convenienceScore: 7,
    bookingUrl: 'https://99app.com/',
    logo: '99',
  },
  {
    id: '99comfort',
    provider: '99',
    name: '99Comfort',
    category: 'passenger',
    base: 4.50,
    rateKm: 2.00,
    rateMin: 0.38,
    minFare: 10.00,
    waitTimeMin: 7,
    features: ['garage-stop', 'extra-legroom'],
    maxPassengers: 4,
    convenienceScore: 8,
    bookingUrl: 'https://99app.com/',
    logo: '99',
  },
  {
    id: '99top',
    provider: '99',
    name: '99Top',
    category: 'passenger',
    base: 6.50,
    rateKm: 3.20,
    rateMin: 0.55,
    minFare: 18.00,
    waitTimeMin: 8,
    features: ['garage-stop', 'premium'],
    maxPassengers: 4,
    convenienceScore: 9,
    bookingUrl: 'https://99app.com/',
    logo: '99',
  },
];

function getNinetyNineOptions(distanceKm, durationMin, serviceType) {
  if (serviceType === 'delivery') return [];

  return NINETYNINE_SERVICES.map(service => {
    const price = calculatePrice(
      service.base, service.rateKm, service.rateMin,
      distanceKm, durationMin, service.minFare, SURGE
    );
    const totalDuration = durationMin + service.waitTimeMin;

    return {
      id: service.id,
      provider: service.provider,
      name: service.name,
      category: service.category,
      logo: service.logo,
      estimatedCost: priceRange(price),
      estimatedDuration: durationRange(totalDuration),
      waitTimeMin: service.waitTimeMin,
      features: service.features,
      maxPassengers: service.maxPassengers,
      isMultimodal: false,
      convenienceScore: service.convenienceScore,
      bookingUrl: service.bookingUrl,
      segments: [{
        mode: 'car',
        description: `${service.name} direto`,
        durationMin: Math.round(durationMin),
        costBRL: Math.round(price * 100) / 100,
      }],
    };
  });
}

module.exports = { getNinetyNineOptions };
