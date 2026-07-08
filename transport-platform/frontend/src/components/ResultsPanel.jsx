import React, { useState, useMemo } from 'react';
import ServiceCard from './ServiceCard';
import FilterPanel from './FilterPanel';
import { formatDistance, formatDuration } from '../utils/formatters';

const styles = {
  section: { display: 'flex', flexDirection: 'column', gap: '12px' },
  header: {
    background: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius)',
    padding: '16px 20px',
  },
  routeInfo: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    marginTop: '8px',
    fontSize: '0.82rem',
    color: 'var(--color-text-muted)',
  },
  stat: { display: 'flex', alignItems: 'center', gap: '5px' },
  empty: {
    background: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius)',
    padding: '32px',
    textAlign: 'center',
    color: 'var(--color-text-muted)',
  },
  grid: { display: 'flex', flexDirection: 'column', gap: '10px' },
  sectionTitle: {
    fontSize: '0.75rem',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    fontWeight: 600,
    padding: '4px 0',
    borderBottom: '1px solid var(--color-border)',
    marginBottom: '4px',
  },
};

function applyClientFilters(routes, filters) {
  if (!filters) return routes;
  return routes.filter(r => {
    if (filters.petFriendly && !r.features?.includes('pet-friendly')) return false;
    if (filters.garageStop && !r.features?.includes('garage-stop')) return false;
    if (filters.multimodalOnly && !r.isMultimodal) return false;
    if (filters.maxCost && r.estimatedCost.avg > filters.maxCost) return false;
    return true;
  });
}

export default function ResultsPanel({ data, loading, error }) {
  const [clientFilters, setClientFilters] = useState(null);

  const allRoutes = data?.routes || [];
  const filtered = useMemo(() => applyClientFilters(allRoutes, clientFilters), [allRoutes, clientFilters]);

  const passengers = filtered.filter(r => r.category === 'passenger');
  const deliveries = filtered.filter(r => r.category === 'delivery');
  const showBoth = passengers.length > 0 && deliveries.length > 0;

  if (loading) {
    return (
      <div style={styles.empty}>
        <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🔍</div>
        <div style={{ fontWeight: 600 }}>Buscando opções...</div>
        <div style={{ fontSize: '0.85rem', marginTop: '6px' }}>Consultando serviços disponíveis</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...styles.empty, border: '1px solid rgba(255,82,82,0.3)', background: 'rgba(255,82,82,0.05)' }}>
        <div style={{ fontSize: '2rem', marginBottom: '8px' }}>⚠️</div>
        <div style={{ fontWeight: 600, color: 'var(--color-danger)' }}>Erro na busca</div>
        <div style={{ fontSize: '0.85rem', marginTop: '6px', color: 'var(--color-text-muted)' }}>{error}</div>
        <div style={{ fontSize: '0.78rem', marginTop: '8px', color: 'var(--color-text-muted)' }}>
          Verifique se o backend está rodando em localhost:3001
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div style={styles.empty}>
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🚌</div>
        <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px' }}>TransportaSP</div>
        <div style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
          Compare Uber, 99, Lalamove, Loggi, transporte público e rotas multimodais entre qualquer ponto de São Paulo e região.
        </div>
        <div style={{ fontSize: '0.82rem', marginTop: '12px', color: 'var(--color-primary)' }}>
          ← Preencha o formulário e clique em "Buscar opções"
        </div>
      </div>
    );
  }

  return (
    <div style={styles.section}>
      {/* Route summary */}
      <div style={styles.header}>
        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
          📍 {data.origin?.address} → {data.destination?.address}
        </div>
        <div style={styles.routeInfo}>
          {data.route && (
            <>
              <span style={styles.stat}>📏 {formatDistance(data.route.distanceKm)}</span>
              <span style={styles.stat}>🕐 ~{Math.round(data.route.durationMin)} min (tráfego normal)</span>
            </>
          )}
          <span style={styles.stat}>📋 {filtered.length} opções encontradas</span>
          {data.route?.estimated && (
            <span style={{ color: 'var(--color-accent)', fontSize: '0.75rem' }}>
              ⚠️ Distância estimada (sem rota exata)
            </span>
          )}
        </div>
      </div>

      {/* Client-side filters */}
      <FilterPanel results={allRoutes} onFilter={setClientFilters} />

      {filtered.length === 0 ? (
        <div style={styles.empty}>
          <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>😕</div>
          <div>Nenhuma opção para esses filtros.</div>
          <div style={{ fontSize: '0.82rem', marginTop: '6px' }}>Tente remover alguns filtros.</div>
        </div>
      ) : (
        <div style={styles.grid}>
          {showBoth && passengers.length > 0 && (
            <div style={styles.sectionTitle}>🚗 Transporte de passageiros ({passengers.length})</div>
          )}
          {passengers.map((r, i) => (
            <ServiceCard key={r.id} route={r} rank={i + 1} />
          ))}

          {showBoth && deliveries.length > 0 && (
            <div style={{ ...styles.sectionTitle, marginTop: '8px' }}>📦 Entrega de itens ({deliveries.length})</div>
          )}
          {deliveries.map((r, i) => (
            <ServiceCard key={r.id} route={r} rank={i + 1} />
          ))}

          {!showBoth && filtered.map((r, i) => (
            <ServiceCard key={r.id} route={r} rank={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
