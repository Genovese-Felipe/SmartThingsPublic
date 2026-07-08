const { calculatePrice, priceRange, durationRange } = require('../utils/pricing');

const LOGGI_SERVICES = [
  {
    id: 'loggi-moto',
    provider: 'Loggi',
    name: 'Loggi Moto',
    category: 'delivery',
    base: 10.00,
    rateKm: 1.90,
    rateMin: 0,
    minFare: 10.00,
    waitTimeMin: 20,
    features: ['small-items'],
    maxItemSize: 'small',
    maxWeightKg: 10,
    description: 'Documentos e pacotes leves',
    convenienceScore: 6,
    bookingUrl: 'https://www.loggi.com/',
    logo: 'loggi',
  },
  {
    id: 'loggi-carro',
    provider: 'Loggi',
    name: 'Loggi Carro',
    category: 'delivery',
    base: 22.00,
    rateKm: 3.20,
    rateMin: 0,
    minFare: 22.00,
    waitTimeMin: 25,
    features: ['garage-stop', 'medium-items'],
    maxItemSize: 'medium',
    maxWeightKg: 200,
    description: 'Caixas e volumes médios',
    convenienceScore: 7,
    bookingUrl: 'https://www.loggi.com/',
    logo: 'loggi',
  },
];

function getLoggiOptions(distanceKm, durationMin, itemSize) {
  return LOGGI_SERVICES
    .filter(s => {
      if (!itemSize) return true;
      const sizeRank = { small: 1, medium: 2, large: 3 };
      return sizeRank[s.maxItemSize] >= sizeRank[itemSize];
    })
    .map(service => {
      const price = calculatePrice(
        service.base, service.rateKm, service.rateMin,
        distanceKm, durationMin, service.minFare, 1.0
      );
      const totalDuration = durationMin + service.waitTimeMin;

      return {
        id: service.id,
        provider: service.provider,
        name: service.name,
        category: service.category,
        logo: service.logo,
        estimatedCost: priceRange(price, 0.1),
        estimatedDuration: durationRange(totalDuration, 0.15),
        waitTimeMin: service.waitTimeMin,
        features: service.features,
        maxItemSize: service.maxItemSize,
        description: service.description,
        isMultimodal: false,
        convenienceScore: service.convenienceScore,
        bookingUrl: service.bookingUrl,
        segments: [{
          mode: service.maxItemSize === 'small' ? 'motorcycle' : 'car',
          description: service.name,
          durationMin: Math.round(durationMin),
          costBRL: Math.round(price * 100) / 100,
        }],
      };
    });
}

module.exports = { getLoggiOptions };
