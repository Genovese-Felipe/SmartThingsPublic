const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 3600 });

// Local dictionary of São Paulo addresses and neighborhoods
// Used as primary source; external APIs (Nominatim) available when network allows
const SP_LOCATIONS = [
  // --- User scenario addresses ---
  { keys: ['rua josé bento', 'jose bento', 'condomínio josé bento', 'cambuci 480'], lat: -23.5645, lng: -46.6305, displayName: 'Rua José Bento 480, Cambuci, São Paulo, SP' },
  { keys: ['barcelona', 'são caetano do sul', 'sao caetano do sul', 'barcelona são caetano'], lat: -23.6251, lng: -46.5629, displayName: 'Bairro Barcelona, São Caetano do Sul, SP' },

  // --- São Paulo neighborhoods ---
  { keys: ['cambuci', 'cambuci sp'], lat: -23.5629, lng: -46.6337, displayName: 'Cambuci, São Paulo, SP' },
  { keys: ['centro sp', 'praça da sé', 'sé', 'centro de são paulo'], lat: -23.5489, lng: -46.6388, displayName: 'Centro, São Paulo, SP' },
  { keys: ['paulista', 'avenida paulista', 'av paulista', 'bela vista'], lat: -23.5616, lng: -46.6561, displayName: 'Avenida Paulista, São Paulo, SP' },
  { keys: ['moema', 'ibirapuera'], lat: -23.6012, lng: -46.6688, displayName: 'Moema, São Paulo, SP' },
  { keys: ['pinheiros', 'largo de pinheiros'], lat: -23.5630, lng: -46.6831, displayName: 'Pinheiros, São Paulo, SP' },
  { keys: ['vila madalena', 'madalena'], lat: -23.5543, lng: -46.6927, displayName: 'Vila Madalena, São Paulo, SP' },
  { keys: ['jardins', 'jardim paulista', 'jardim europa'], lat: -23.5726, lng: -46.6620, displayName: 'Jardins, São Paulo, SP' },
  { keys: ['lapa'], lat: -23.5221, lng: -46.7043, displayName: 'Lapa, São Paulo, SP' },
  { keys: ['tatuapé'], lat: -23.5353, lng: -46.5714, displayName: 'Tatuapé, São Paulo, SP' },
  { keys: ['morumbi', 'jardim morumbi'], lat: -23.6106, lng: -46.7249, displayName: 'Morumbi, São Paulo, SP' },
  { keys: ['santana', 'tucuruvi'], lat: -23.4878, lng: -46.6263, displayName: 'Santana, São Paulo, SP' },
  { keys: ['brooklin', 'brooklin novo'], lat: -23.6196, lng: -46.6892, displayName: 'Brooklin, São Paulo, SP' },
  { keys: ['ipiranga'], lat: -23.5913, lng: -46.6039, displayName: 'Ipiranga, São Paulo, SP' },
  { keys: ['sacomã', 'sacoma'], lat: -23.6071, lng: -46.5893, displayName: 'Sacomã, São Paulo, SP' },
  { keys: ['vila prudente'], lat: -23.5897, lng: -46.5813, displayName: 'Vila Prudente, São Paulo, SP' },
  { keys: ['santo amaro', 'campo belo'], lat: -23.6525, lng: -46.7113, displayName: 'Santo Amaro, São Paulo, SP' },
  { keys: ['higienópolis', 'higienopolis'], lat: -23.5455, lng: -46.6583, displayName: 'Higienópolis, São Paulo, SP' },
  { keys: ['perdizes'], lat: -23.5355, lng: -46.6686, displayName: 'Perdizes, São Paulo, SP' },
  { keys: ['itaim bibi', 'itaim'], lat: -23.5871, lng: -46.6811, displayName: 'Itaim Bibi, São Paulo, SP' },
  { keys: ['paraíso', 'paraiso'], lat: -23.5892, lng: -46.6373, displayName: 'Paraíso, São Paulo, SP' },
  { keys: ['vila mariana', 'mirandópolis'], lat: -23.5872, lng: -46.6388, displayName: 'Vila Mariana, São Paulo, SP' },
  { keys: ['liberdade'], lat: -23.5656, lng: -46.6328, displayName: 'Liberdade, São Paulo, SP' },
  { keys: ['brás', 'bras'], lat: -23.5448, lng: -46.6211, displayName: 'Brás, São Paulo, SP' },
  { keys: ['consolação', 'consolacao'], lat: -23.5533, lng: -46.6579, displayName: 'Consolação, São Paulo, SP' },

  // --- Metro stations SP ---
  { keys: ['metrô ana rosa', 'metro ana rosa', 'estação ana rosa'], lat: -23.5935, lng: -46.6382, displayName: 'Metrô Ana Rosa, São Paulo, SP' },
  { keys: ['metrô paraíso', 'metro paraiso', 'estação paraíso'], lat: -23.5892, lng: -46.6373, displayName: 'Metrô Paraíso, São Paulo, SP' },
  { keys: ['metrô sé', 'metro se', 'estação sé'], lat: -23.5504, lng: -46.6338, displayName: 'Metrô Sé, São Paulo, SP' },

  // --- ABC Paulista ---
  { keys: ['santo andré', 'santo andre', 'centro santo andré'], lat: -23.6639, lng: -46.5383, displayName: 'Santo André, SP' },
  { keys: ['são bernardo', 'sao bernardo do campo', 'são bernardo do campo'], lat: -23.6938, lng: -46.5650, displayName: 'São Bernardo do Campo, SP' },
  { keys: ['diadema'], lat: -23.6862, lng: -46.6219, displayName: 'Diadema, SP' },
  { keys: ['mauá', 'maua'], lat: -23.6678, lng: -46.4621, displayName: 'Mauá, SP' },
  { keys: ['ribeirão pires', 'ribeirao pires'], lat: -23.7108, lng: -46.4092, displayName: 'Ribeirão Pires, SP' },

  // --- Other cities in greater São Paulo ---
  { keys: ['osasco'], lat: -23.5326, lng: -46.7920, displayName: 'Osasco, SP' },
  { keys: ['guarulhos'], lat: -23.4543, lng: -46.5338, displayName: 'Guarulhos, SP' },
  { keys: ['barueri'], lat: -23.5054, lng: -46.8761, displayName: 'Barueri, SP' },
  { keys: ['mogi das cruzes', 'mogi'], lat: -23.5232, lng: -46.1870, displayName: 'Mogi das Cruzes, SP' },
];

function findInDictionary(address) {
  const query = address.toLowerCase().trim()
    .normalize('NFD').replace(/[̀-ͯ]/g, '') // strip accents for matching
    .replace(/,.*/, '').trim(); // compare first part only

  const queryFull = address.toLowerCase().trim();

  for (const loc of SP_LOCATIONS) {
    for (const key of loc.keys) {
      const keyNorm = key.normalize('NFD').replace(/[̀-ͯ]/g, '');
      if (queryFull.includes(key) || query.includes(keyNorm) || keyNorm.includes(query)) {
        return { lat: loc.lat, lng: loc.lng, displayName: loc.displayName };
      }
    }
  }
  return null;
}

async function tryNominatim(address) {
  try {
    const axios = require('axios');
    const NOMINATIM_URL = process.env.NOMINATIM_BASE_URL || 'https://nominatim.openstreetmap.org';
    const response = await axios.get(`${NOMINATIM_URL}/search`, {
      params: { q: address, format: 'json', limit: 1, countrycodes: 'br' },
      headers: { 'User-Agent': 'TransportPlatformSP/1.0' },
      timeout: 5000,
    });
    if (response.data && response.data.length) {
      return {
        lat: parseFloat(response.data[0].lat),
        lng: parseFloat(response.data[0].lon),
        displayName: response.data[0].display_name,
      };
    }
  } catch {
    // Nominatim unavailable, fall back to dictionary
  }
  return null;
}

async function geocode(address) {
  const cacheKey = `geo:${address.toLowerCase().trim()}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  // 1. Try local dictionary first (fast, no network)
  const local = findInDictionary(address);
  if (local) {
    cache.set(cacheKey, local);
    return local;
  }

  // 2. Try Nominatim (requires network access)
  const remote = await tryNominatim(address);
  if (remote) {
    cache.set(cacheKey, remote);
    return remote;
  }

  throw new Error(
    `Endereço não encontrado: "${address}". ` +
    `Tente usar nomes de bairros ou pontos conhecidos de São Paulo.`
  );
}

function distanceBetween(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const c = sinDLat * sinDLat + Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * sinDLng * sinDLng;
  return R * 2 * Math.atan2(Math.sqrt(c), Math.sqrt(1 - c));
}

module.exports = { geocode, distanceBetween };
