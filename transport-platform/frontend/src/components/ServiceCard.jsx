import React, { useState } from 'react';
import { formatPriceRange, formatDuration, providerColor, modeIcon, modeLabel, formatBRL } from '../utils/formatters';
import MultimodalBadge from './MultimodalBadge';

const PROVIDER_EMOJIS = {
  Uber: '⚫',
  '99': '🟡',
  Lalamove: '🟠',
  Loggi: '🔵',
  SPTrans: '🔴',
  'Metrô SP': '🟢',
  'SPTrans + Metrô': '🟢',
  Multimodal: '🟣',
};

const FEATURE_LABELS = {
  'pet-friendly': '🐾 Pet',
  'garage-stop': '🏢 Garagem',
  'extra-legroom': '💺 Espaço extra',
  premium: '⭐ Premium',
  fast: '⚡ Rápido',
  'small-items': '📦 Pequenos',
  'medium-items': '📦 Médios',
  'large-items': '📦 Grandes',
  'heavy-items': '⚖️ Pesados',
};

const BADGE_STYLE = {
  'Melhor Preço': { background: 'rgba(0,200,83,0.15)', color: '#00c853', border: '1px solid rgba(0,200,83,0.3)' },
  'Mais Rápido': { background: 'rgba(64,196,255,0.15)', color: '#40c4ff', border: '1px solid rgba(64,196,255,0.3)' },
};

export default function ServiceCard({ route, rank }) {
  const [expanded, setExpanded] = useState(false);
  const color = providerColor(route.provider);
  const emoji = PROVIDER_EMOJIS[route.provider] || '🚀';

  const cardStyle = {
    background: 'var(--color-surface)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius)',
    padding: '18px 20px',
    position: 'relative',
    transition: 'border-color 0.2s, transform 0.1s',
    cursor: 'pointer',
    borderLeft: `4px solid ${color}`,
  };

  return (
    <div style={cardStyle} onClick={() => setExpanded(!expanded)}>
      {/* Badge */}
      {route.badge && (
        <div style={{
          position: 'absolute',
          top: '-10px',
          right: '16px',
          ...BADGE_STYLE[route.badge],
          borderRadius: '12px',
          padding: '3px 10px',
          fontSize: '0.72rem',
          fontWeight: 700,
        }}>
          {route.badge}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        {/* Left: provider + name */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '1.3rem' }}>{emoji}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-text)' }}>{route.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{route.provider}</div>
            </div>
            {route.isMultimodal && (
              <span style={{
                background: 'rgba(124,77,255,0.15)',
                color: '#7c4dff',
                border: '1px solid rgba(124,77,255,0.3)',
                borderRadius: '10px',
                padding: '2px 8px',
                fontSize: '0.68rem',
                fontWeight: 600,
              }}>MULTIMODAL</span>
            )}
          </div>

          {/* Feature chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
            {(route.features || []).map(f => FEATURE_LABELS[f] && (
              <span key={f} style={{
                background: 'var(--color-surface2)',
                border: '1px solid var(--color-border)',
                borderRadius: '10px',
                padding: '2px 8px',
                fontSize: '0.68rem',
                color: 'var(--color-text-muted)',
              }}>{FEATURE_LABELS[f]}</span>
            ))}
            {route.maxItemSize && (
              <span style={{
                background: 'rgba(255,214,0,0.1)',
                border: '1px solid rgba(255,214,0,0.2)',
                borderRadius: '10px',
                padding: '2px 8px',
                fontSize: '0.68rem',
                color: 'var(--color-accent)',
              }}>
                Até {route.maxItemSize === 'small' ? 'pequeno' : route.maxItemSize === 'medium' ? 'médio' : 'grande'}
              </span>
            )}
          </div>

          {route.description && (
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '6px' }}>
              {route.description}
            </div>
          )}
        </div>

        {/* Right: price + time */}
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--color-primary)' }}>
            {formatPriceRange(route.estimatedCost)}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '2px' }}>
            ⏱ {formatDuration(route.estimatedDuration)}
          </div>
          {route.waitTimeMin && (
            <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
              + ~{route.waitTimeMin}min espera
            </div>
          )}
        </div>
      </div>

      {/* Expand indicator */}
      <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
        {expanded ? '▲ menos detalhes' : '▼ ver detalhes'}
      </div>

      {/* Expanded section */}
      {expanded && (
        <div style={{ borderTop: '1px solid var(--color-border)', marginTop: '12px', paddingTop: '12px' }}>
          <MultimodalBadge segments={route.segments} />

          {route.segments && route.segments.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: '6px', fontWeight: 600, textTransform: 'uppercase' }}>
                Trajeto detalhado
              </div>
              {route.segments.map((seg, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 0',
                  borderBottom: i < route.segments.length - 1 ? '1px solid var(--color-border)' : 'none',
                  fontSize: '0.82rem',
                }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>
                    {modeIcon(seg.mode)} {seg.description}
                  </span>
                  <span style={{ color: seg.costBRL > 0 ? 'var(--color-accent)' : 'var(--color-text-muted)', whiteSpace: 'nowrap', marginLeft: '8px' }}>
                    {seg.durationMin}min {seg.costBRL > 0 ? `• ${formatBRL(seg.costBRL)}` : '• gratuito'}
                  </span>
                </div>
              ))}
            </div>
          )}

          {route.nearestOriginStation && (
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '8px' }}>
              🚇 Estação mais próxima da origem: <strong>{route.nearestOriginStation}</strong>
            </div>
          )}
          {route.nearestDestStation && (
            <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginTop: '3px' }}>
              🚇 Estação mais próxima do destino: <strong>{route.nearestDestStation}</strong>
            </div>
          )}

          {route.bookingUrl && (
            <a
              href={route.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                display: 'inline-block',
                marginTop: '12px',
                background: color,
                color: ['#000000', '#ffca00'].includes(color) ? '#fff' : '#fff',
                borderRadius: '6px',
                padding: '8px 16px',
                fontSize: '0.82rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Abrir {route.provider} →
            </a>
          )}
        </div>
      )}
    </div>
  );
}
