import React from 'react';
import { modeIcon, modeLabel, formatBRL } from '../utils/formatters';

export default function MultimodalBadge({ segments }) {
  if (!segments || segments.length <= 1) return null;

  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: '4px',
      marginTop: '10px',
      background: 'rgba(124,77,255,0.08)',
      border: '1px solid rgba(124,77,255,0.2)',
      borderRadius: '8px',
      padding: '8px 12px',
    }}>
      {segments.map((seg, i) => (
        <React.Fragment key={i}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
            <span style={{ fontSize: '1.1rem' }}>{modeIcon(seg.mode)}</span>
            <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
              {modeLabel(seg.mode)}
            </span>
            <span style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)' }}>
              {seg.durationMin}min
            </span>
            {seg.costBRL > 0 && (
              <span style={{ fontSize: '0.65rem', color: 'var(--color-accent)' }}>
                {formatBRL(seg.costBRL)}
              </span>
            )}
          </div>
          {i < segments.length - 1 && (
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '-8px' }}>→</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
