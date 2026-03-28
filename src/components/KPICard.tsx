import React from 'react';

export function KPICard({ title, value, icon, subtitle, colorClass = "blue" }: { title: string, value: string | number, icon: React.ReactNode, subtitle?: string, colorClass?: string }) {
    return (
        <div style={{
            backgroundColor: 'white',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            border: '1px solid var(--border)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '0.875rem', fontWeight: 600, color: '#64748b', margin: 0 }}>{title}</h3>
                <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: `var(--${colorClass}-light, #eff6ff)`,
                    color: `var(--${colorClass}, #3b82f6)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {icon}
                </div>
            </div>
            <div>
                <p style={{ fontSize: '1.875rem', fontWeight: 700, margin: 0, color: 'var(--foreground)' }}>{value}</p>
                {subtitle && (
                    <p style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem', fontWeight: 500 }}>
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}
