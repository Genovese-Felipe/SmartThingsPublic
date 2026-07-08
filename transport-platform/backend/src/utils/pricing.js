function calculatePrice(base, rateKm, rateMin, distanceKm, durationMin, minFare, surgeMultiplier = 1.0) {
  const price = (base + rateKm * distanceKm + rateMin * durationMin) * surgeMultiplier;
  return Math.max(price, minFare);
}

function priceRange(price, variancePct = 0.15) {
  return {
    min: Math.round(price * (1 - variancePct) * 100) / 100,
    max: Math.round(price * (1 + variancePct) * 100) / 100,
    avg: Math.round(price * 100) / 100,
    currency: 'BRL',
  };
}

function durationRange(durationMin, variancePct = 0.2) {
  return {
    min: Math.round(durationMin * (1 - variancePct)),
    max: Math.round(durationMin * (1 + variancePct)),
    avg: Math.round(durationMin),
    unit: 'minutes',
  };
}

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

module.exports = { calculatePrice, priceRange, durationRange, formatBRL };
