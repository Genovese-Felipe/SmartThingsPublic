import React, { useState } from 'react';
import SearchForm from './components/SearchForm';
import ResultsPanel from './components/ResultsPanel';
import { searchTransport, searchDelivery } from './services/api';

const styles = {
  app: { minHeight: '100vh', display: 'flex', flexDirection: 'column' },
  header: {
    background: 'var(--color-surface)',
    borderBottom: '1px solid var(--color-border)',
    padding: '14px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logo: { fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-primary)', letterSpacing: '-0.02em' },
  subtitle: { fontSize: '0.78rem', color: 'var(--color-text-muted)' },
  main: {
    flex: 1,
    display: 'grid',
    gridTemplateColumns: '380px 1fr',
    gap: '20px',
    padding: '20px 24px',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    alignItems: 'start',
  },
  footer: {
    background: 'var(--color-surface)',
    borderTop: '1px solid var(--color-border)',
    padding: '12px 24px',
    fontSize: '0.75rem',
    color: 'var(--color-text-muted)',
    textAlign: 'center',
  },
  statusDot: (ok) => ({
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: ok ? 'var(--color-primary)' : 'var(--color-danger)',
    display: 'inline-block',
    marginRight: '5px',
  }),
};

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSearch, setLastSearch] = useState(null);

  async function handleSearch(params) {
    setLoading(true);
    setError(null);
    setLastSearch(params);

    try {
      let result;
      if (params.serviceType === 'delivery') {
        result = await searchDelivery({
          origin: params.origin,
          destination: params.destination,
          itemSize: params.itemSize || 'small',
          preferences: params.preferences,
        });
      } else {
        result = await searchTransport({
          origin: params.origin,
          destination: params.destination,
          serviceType: params.serviceType,
          preferences: { ...params.preferences, itemSize: params.itemSize },
        });
      }
      setData(result);
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <div>
          <div style={styles.logo}>🚌 TransportaSP</div>
          <div style={styles.subtitle}>Compare transporte e entregas em São Paulo e região</div>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--color-text-muted)', textAlign: 'right' }}>
          Uber · 99 · Lalamove · Loggi<br />
          SPTrans · Metrô · CPTM · Multimodal
        </div>
      </header>

      <main style={styles.main}>
        <aside>
          <SearchForm onSearch={handleSearch} loading={loading} />
        </aside>
        <section>
          <ResultsPanel data={data} loading={loading} error={error} />
        </section>
      </main>

      <footer style={styles.footer}>
        <span>TransportaSP MVP — Dados de preços são estimativas baseadas em tarifas de mercado · Agosto 2025</span>
        <span style={{ marginLeft: '16px' }}>
          <span style={styles.statusDot(!error)} />
          {error ? 'Backend offline' : 'Sistema ativo'}
        </span>
      </footer>
    </div>
  );
}
