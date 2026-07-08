const { calculatePrice, priceRange, durationRange } = require('../utils/pricing');

const LALAMOVE_SERVICES = [
  {
    id: 'lalamove-moto',
    provider: 'Lalamove',
    name: 'Lalamove Moto',
    category: 'delivery',
    base: 12.00,
    rateKm: 2.00,
    rateMin: 0,
    minFare: 12.00,
    waitTimeMin: 15,
    features: ['small-items', 'fast'],
    maxItemSize: 'small',
    maxWeightKg: 10,
    description: 'Ideal para envelopes, documentos e pacotes pequenos',
    convenienceScore: 7,
    bookingUrl: 'https://www.lalamove.com/pt-br/',
    logo: 'lalamove',
  },
  {
    id: 'lalamove-carro',
    provider: 'Lalamove',
    name: 'Lalamove Carro',
    category: 'delivery',
    base: 25.00,
    rateKm: 3.50,
    rateMin: 0,
    minFare: 25.00,
    waitTimeMin: 20,
    features: ['garage-stop', 'medium-items'],
    maxItemSize: 'medium',
    maxWeightKg: 300,
    description: 'Sacolas de supermercado, caixas médias e itens domésticos',
    convenienceScore: 8,
    bookingUrl: 'https://www.lalamove.com/pt-br/',
    logo: 'lalamove',
  },
  {
    id: 'lalamove-van',
    provider: 'Lalamove',
    name: 'Lalamove Van/Utilitário',
    category: 'delivery',
    base: 45.00,
    rateKm: 5.50,
    rateMin: 0,
    minFare: 45.00,
    waitTimeMin: 25,
    features: ['garage-stop', 'large-items', 'heavy-items'],
    maxItemSize: 'large',
    maxWeightKg: 800,
    description: 'Móveis, eletrodomésticos e volumes grandes',
    convenienceScore: 9,
    bookingUrl: 'https://www.lalamove.com/pt-br/',
    logo: 'lalamove',
  },
];

function getLalamoveOptions(distanceKm, durationMin, itemSize) {
  return LALAMOVE_SERVICES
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
        maxWeightKg: service.maxWeightKg,
        description: service.description,
        isMultimodal: false,
        convenienceScore: service.convenienceScore,
        bookingUrl: service.bookingUrl,
        segments: [{
          mode: service.maxItemSize === 'small' ? 'motorcycle' : 'van',
          description: service.name,
          durationMin: Math.round(durationMin),
          costBRL: Math.round(price * 100) / 100,
        }],
      };
    });
}

module.exports = { getLalamoveOptions };
