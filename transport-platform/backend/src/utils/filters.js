function applyFilters(options, preferences = {}) {
  if (!preferences) return options;

  return options.filter(option => {
    if (preferences.petFriendly && !option.features.includes('pet-friendly')) {
      return false;
    }
    if (preferences.garageStop && !option.features.includes('garage-stop')) {
      return false;
    }
    if (preferences.itemSize) {
      const sizeMap = { small: ['small'], medium: ['small', 'medium'], large: ['small', 'medium', 'large'] };
      const allowed = sizeMap[preferences.itemSize] || [];
      if (option.maxItemSize && !allowed.includes(option.maxItemSize)) {
        return false;
      }
    }
    if (preferences.maxPrice && option.estimatedCost.max > preferences.maxPrice) {
      return false;
    }
    if (preferences.maxDuration && option.estimatedDuration.min > preferences.maxDuration) {
      return false;
    }
    return true;
  });
}

function sortOptions(options, prioritize = 'cost') {
  const sorted = [...options];
  if (prioritize === 'cost') {
    sorted.sort((a, b) => a.estimatedCost.avg - b.estimatedCost.avg);
  } else if (prioritize === 'time') {
    sorted.sort((a, b) => a.estimatedDuration.avg - b.estimatedDuration.avg);
  } else if (prioritize === 'convenience') {
    sorted.sort((a, b) => (b.convenienceScore || 0) - (a.convenienceScore || 0));
  }
  return sorted;
}

module.exports = { applyFilters, sortOptions };
