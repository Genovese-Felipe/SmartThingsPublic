import React, { useState } from 'react';

const QUICK_ADDRESSES = [
  { label: 'Minha casa (Cambuci)', value: 'Rua José Bento 480, Cambuci, São Paulo, SP' },
  { label: 'Casa da mãe (Barcelona SCS)', value: 'Bairro Barcelona, São Caetano do Sul, SP' },
  { label: 'Centro SP', value: 'Praça da Sé, São Paulo, SP' },
  { label: 'Paulista', value: 'Avenida Paulista, São Paulo, SP' },
];

const styles = {
  form: {
    background: 'var(--color-surface)',
    borderRadius: 'var(--radius)',
    padding: '28px',
    border: '1px solid var(--color-border)',
    boxShadow: 'var(--shadow)',
  },
  title: {
    fontSize: '1.1rem',
    fontWeight: 700,
    marginBottom: '20px',
    color: 'var(--color-primary)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  row: { display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '16px' },
  fieldGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 },
  input: {
    background: 'var(--color-surface2)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    padding: '12px 14px',
    color: 'var(--color-text)',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s',
    width: '100%',
  },
  select: {
    background: 'var(--color-surface2)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    padding: '12px 14px',
    color: 'var(--color-text)',
    fontSize: '0.95rem',
    outline: 'none',
    cursor: 'pointer',
    width: '100%',
  },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' },
  quickBtn: {
    background: 'var(--color-surface2)',
    border: '1px solid var(--color-border)',
    borderRadius: '6px',
    padding: '6px 10px',
    color: 'var(--color-text-muted)',
    fontSize: '0.75rem',
    cursor: 'pointer',
    transition: 'all 0.15s',
  },
  separator: { borderTop: '1px solid var(--color-border)', margin: '16px 0' },
  checkRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' },
  checkbox: { display: 'flex', alignItems: 'center', gap: '7px', cursor: 'pointer', fontSize: '0.87rem', color: 'var(--color-text-muted)' },
  submitBtn: {
    width: '100%',
    background: 'var(--color-primary)',
    color: '#000',
    border: 'none',
    borderRadius: '8px',
    padding: '14px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'background 0.2s, transform 0.1s',
    marginTop: '4px',
  },
  swapBtn: {
    background: 'var(--color-surface2)',
    border: '1px solid var(--color-border)',
    borderRadius: '50%',
    width: '32px',
    height: '32px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginBottom: '0',
    flexShrink: 0,
    color: 'var(--color-text-muted)',
  },
};

export default function SearchForm({ onSearch, loading }) {
  const [origin, setOrigin] = useState('Rua José Bento 480, Cambuci, São Paulo, SP');
  const [destination, setDestination] = useState('Bairro Barcelona, São Caetano do Sul, SP');
  const [serviceType, setServiceType] = useState('both');
  const [itemSize, setItemSize] = useState('small');
  const [petFriendly, setPetFriendly] = useState(false);
  const [garageStop, setGarageStop] = useState(false);
  const [prioritize, setPrioritize] = useState('cost');

  function handleSwap() {
    setOrigin(destination);
    setDestination(origin);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!origin.trim() || !destination.trim()) return;
    onSearch({
      origin: origin.trim(),
      destination: destination.trim(),
      serviceType,
      itemSize: serviceType !== 'passenger' ? itemSize : undefined,
      preferences: { petFriendly, garageStop, prioritize },
    });
  }

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <div style={styles.title}>🗺️ Planejar Deslocamento</div>

      {/* Quick fill buttons */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '6px' }}>Endereços rápidos:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {QUICK_ADDRESSES.map(a => (
            <button key={a.value} type="button" style={styles.quickBtn}
              onClick={() => setOrigin(a.value)}
              title={`Usar como origem: ${a.value}`}>
              ↑ {a.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '5px' }}>
          {QUICK_ADDRESSES.map(a => (
            <button key={a.value + '_dest'} type="button" style={styles.quickBtn}
              onClick={() => setDestination(a.value)}
              title={`Usar como destino: ${a.value}`}>
              ↓ {a.label}
            </button>
          ))}
        </div>
      </div>

      <div style={styles.separator} />

      {/* Origin + Destination */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', marginBottom: '16px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>🏠 Origem</label>
            <input
              style={styles.input}
              value={origin}
              onChange={e => setOrigin(e.target.value)}
              placeholder="Ex: Rua José Bento 480, Cambuci, SP"
              required
            />
          </div>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>📍 Destino</label>
            <input
              style={styles.input}
              value={destination}
              onChange={e => setDestination(e.target.value)}
              placeholder="Ex: Bairro Barcelona, São Caetano do Sul, SP"
              required
            />
          </div>
        </div>
        <button type="button" style={styles.swapBtn} onClick={handleSwap} title="Inverter origem e destino">
          ⇅
        </button>
      </div>

      {/* Service type */}
      <div style={styles.row2}>
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Tipo de serviço</label>
          <select style={styles.select} value={serviceType} onChange={e => setServiceType(e.target.value)}>
            <option value="both">Todos</option>
            <option value="passenger">Transporte de passageiros</option>
            <option value="delivery">Entrega de itens</option>
          </select>
        </div>
        {serviceType !== 'passenger' && (
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Tamanho do item</label>
            <select style={styles.select} value={itemSize} onChange={e => setItemSize(e.target.value)}>
              <option value="small">Pequeno (ex: documentos, lanches)</option>
              <option value="medium">Médio (ex: sacolas, caixas)</option>
              <option value="large">Grande (ex: móveis, eletros)</option>
            </select>
          </div>
        )}
        <div style={styles.fieldGroup}>
          <label style={styles.label}>Priorizar por</label>
          <select style={styles.select} value={prioritize} onChange={e => setPrioritize(e.target.value)}>
            <option value="cost">Menor preço</option>
            <option value="time">Menor tempo</option>
            <option value="convenience">Conveniência</option>
          </select>
        </div>
      </div>

      {/* Filters */}
      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
        Filtros especiais
      </div>
      <div style={styles.checkRow}>
        <label style={styles.checkbox}>
          <input type="checkbox" checked={petFriendly} onChange={e => setPetFriendly(e.target.checked)} />
          🐾 Pet-friendly (levo meu gato)
        </label>
        <label style={styles.checkbox}>
          <input type="checkbox" checked={garageStop} onChange={e => setGarageStop(e.target.checked)} />
          🏢 Para dentro da garagem
        </label>
      </div>

      <button type="submit" style={styles.submitBtn} disabled={loading}>
        {loading ? '🔍 Buscando...' : '🔍 Buscar opções'}
      </button>
    </form>
  );
}
