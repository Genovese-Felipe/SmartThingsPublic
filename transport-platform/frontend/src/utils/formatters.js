export function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatPriceRange(cost) {
  if (cost.min === cost.max) return formatBRL(cost.min);
  return `${formatBRL(cost.min)} – ${formatBRL(cost.max)}`;
}

export function formatDuration(duration) {
  if (duration.min === duration.max) {
    return `${duration.avg} min`;
  }
  return `${duration.min}–${duration.max} min`;
}

export function formatDistance(km) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

export function modeLabel(mode) {
  const labels = {
    car: 'Carro',
    motorcycle: 'Moto',
    metro: 'Metrô',
    bus: 'Ônibus',
    walk: 'A pé',
    van: 'Van/Utilitário',
    train: 'Trem',
  };
  return labels[mode] || mode;
}

export function modeIcon(mode) {
  const icons = {
    car: '🚗',
    motorcycle: '🏍️',
    metro: '🚇',
    bus: '🚌',
    walk: '🚶',
    van: '🚐',
    train: '🚆',
  };
  return icons[mode] || '🚀';
}

export function providerColor(provider) {
  const colors = {
    Uber: '#000000',
    '99': '#ffca00',
    Lalamove: '#ff6600',
    Loggi: '#0050ff',
    SPTrans: '#e80000',
    'Metrô SP': '#006b3c',
    'SPTrans + Metrô': '#006b3c',
    Multimodal: '#7c4dff',
  };
  return colors[provider] || '#607d8b';
}

export function itemSizeLabel(size) {
  const labels = { small: 'Pequeno', medium: 'Médio', large: 'Grande' };
  return labels[size] || size;
}
