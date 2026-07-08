import React, { useState } from 'react';

const styles = {
  panel: {
    background: 'var(--color-surface)',
    borderRadius: 'var(--radius)',
    padding: '16px 20px',
    border: '1px solid var(--color-border)',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    alignItems: 'center',
  },
  label: { fontSize: '0.8rem', color: 'var(--color-text-muted)', fontWeight: 600 },
  chip: (active) => ({
    padding: '5px 12px',
    borderRadius: '20px',
    border: `1px solid ${active ? 'var(--color-primary)' : 'var(--color-border)'}`,
    background: active ? 'rgba(0,200,83,0.15)' : 'var(--color-surface2)',
    color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
    fontSize: '0.8rem',
    cursor: 'pointer',
    transition: 'all 0.15s',
    userSelect: 'none',
  }),
};

export default function FilterPanel({ results, onFilter }) {
  const [petFilter, setPetFilter] = useState(false);
  const [garageFilter, setGarageFilter] = useState(false);
  const [multimodalOnly, setMultimodalOnly] = useState(false);
  const [maxCost, setMaxCost] = useState('');

  const availableCategories = [...new Set((results || []).map(r => r.category))];

  function toggle(setter, value, key) {
    const next = !value;
    setter(next);
    applyFilters({ [key]: next });
  }

  function applyFilters(overrides = {}) {
    const filters = {
      petFriendly: petFilter,
      garageStop: garageFilter,
      multimodalOnly,
      maxCost: maxCost ? parseFloat(maxCost) : null,
      ...overrides,
    };
    onFilter(filters);
  }

  if (!results || results.length === 0) return null;

  return (
    <div style={styles.panel}>
      <span style={styles.label}>🔧 Filtrar:</span>
      <span
        style={styles.chip(petFilter)}
        onClick={() => toggle(setPetFilter, petFilter, 'petFriendly')}
      >
        🐾 Pet-friendly
      </span>
      <span
        style={styles.chip(garageFilter)}
        onClick={() => toggle(setGarageFilter, garageFilter, 'garageStop')}
      >
        🏢 Para na garagem
      </span>
      <span
        style={styles.chip(multimodalOnly)}
        onClick={() => toggle(setMultimodalOnly, multimodalOnly, 'multimodalOnly')}
      >
        🔀 Multimodal
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={styles.label}>Até R$</span>
        <input
          type="number"
          placeholder="Qualquer"
          value={maxCost}
          onChange={e => {
            setMaxCost(e.target.value);
            applyFilters({ maxCost: e.target.value ? parseFloat(e.target.value) : null });
          }}
          style={{
            width: '80px',
            background: 'var(--color-surface2)',
            border: '1px solid var(--color-border)',
            borderRadius: '6px',
            padding: '5px 8px',
            color: 'var(--color-text)',
            fontSize: '0.8rem',
          }}
        />
      </div>
      <span style={{ ...styles.label, marginLeft: 'auto' }}>
        {results.length} opção{results.length !== 1 ? 'ões' : ''}
      </span>
    </div>
  );
}
