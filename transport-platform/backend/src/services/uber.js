const { calculatePrice, priceRange, durationRange } = require('../utils/pricing');

const SURGE = parseFloat(process.env.SURGE_MULTIPLIER || '1.0');

const UBER_SERVICES = [
  {
    id: 'uberx',
    provider: 'Uber',
    name: 'UberX',
    category: 'passenger',
    base: 3.50,
    rateKm: 1.80,
    rateMin: 0.35,
    minFare: 8.00,
    waitTimeMin: 5,
    features: ['garage-stop'],
    maxPassengers: 4,
    convenienceScore: 7,
    bookingUrl: 'https://m.uber.com/',
    logo: 'uber',
  },
  {
    id: 'ubercomfort',
    provider: 'Uber',
    name: 'Uber Comfort',
    category: 'passenger',
    base: 5.00,
    rateKm: 2.20,
    rateMin: 0.40,
    minFare: 12.00,
    waitTimeMin: 7,
    features: ['garage-stop', 'extra-legroom'],
    maxPassengers: 4,
    convenienceScore: 8,
    bookingUrl: 'https://m.uber.com/',
    logo: 'uber',
  },
  {
    id: 'uberblack',
    provider: 'Uber',
    name: 'Uber Black',
    category: 'passenger',
    base: 7.00,
    rateKm: 3.50,
    rateMin: 0.60,
    minFare: 20.00,
    waitTimeMin: 8,
    features: ['garage-stop', 'premium', 'extra-legroom'],
    maxPassengers: 4,
    convenienceScore: 9,
    bookingUrl: 'https://m.uber.com/',
    logo: 'uber',
  },
  {
    id: 'uberpet',
    provider: 'Uber',
    name: 'Uber Pet',
    category: 'passenger',
    base: 4.50,
    rateKm: 2.00,
    rateMin: 0.38,
    minFare: 10.00,
    waitTimeMin: 8,
    features: ['pet-friendly', 'garage-stop'],
    maxPassengers: 4,
    convenienceScore: 8,
    bookingUrl: 'https://m.uber.com/',
    logo: 'uber',
  },
  {
    id: 'uberflash',
    provider: 'Uber',
    name: 'Uber Flash',
    category: 'delivery',
    base: 5.00,
    rateKm: 2.50,
    rateMin: 0.45,
    minFare: 10.00,
    waitTimeMin: 6,
    features: ['garage-stop'],
    maxItemSize: 'medium',
    convenienceScore: 7,
    bookingUrl: 'https://m.uber.com/',
    logo: 'uber',
  },
];

function getUberOptions(distanceKm, durationMin, serviceType) {
  return UBER_SERVICES
    .filter(s => {
      if (serviceType === 'passenger') return s.category === 'passenger';
      if (serviceType === 'delivery') return s.category === 'delivery';
      return true;
    })
    .map(service => {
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
        maxItemSize: service.maxItemSize,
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

module.exports = { getUberOptions };
