"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, ComposedChart, Area, ScatterChart, Scatter, ZAxis } from 'recharts';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

export function SimpleBarChart({ data, xKey, yKeys, colors = COLORS }: { data: any[], xKey: string, yKeys: string[], colors?: string[] }) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey={xKey} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={80} />
                <Tooltip
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" />
                {yKeys.map((key, index) => (
                    <Bar key={key} dataKey={key} fill={colors[index % colors.length]} />
                ))}
            </BarChart>
        </ResponsiveContainer>
    );
}

export function StackedBarChart({ data, xKey, yKeys, colors = COLORS }: { data: any[], xKey: string, yKeys: string[], colors?: string[] }) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey={xKey} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={80} />
                <Tooltip
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" />
                {yKeys.map((key, index) => (
                    <Bar key={key} dataKey={key} stackId="a" fill={colors[index % colors.length]} radius={index === yKeys.length - 1 ? [2, 2, 0, 0] : [0, 0, 0, 0]} />
                ))}
            </BarChart>
        </ResponsiveContainer>
    );
}

export function SimplePieChart({ data, nameKey, dataKey }: { data: any[], nameKey: string, dataKey: string }) {
    // Filter out zero values for better pie chart rendering
    const validData = data.filter(item => item[dataKey] > 0);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={validData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey={dataKey}
                    nameKey={nameKey}
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    labelLine={false}
                >
                    {validData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
}

export function SimpleLineChart({ data, xKey, yKeys, colors = COLORS }: { data: any[], xKey: string, yKeys: string[], colors?: string[] }) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey={xKey} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={80} />
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" />
                {yKeys.map((key, index) => (
                    <Line type="monotone" key={key} dataKey={key} stroke={colors[index % colors.length]} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                ))}
            </LineChart>
        </ResponsiveContainer>
    );
}

export function ComposedBarLineChart({ data, xKey, barKeys, lineKeys, colors = COLORS }: { data: any[], xKey: string, barKeys: string[], lineKeys: string[], colors?: string[] }) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey={xKey} axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 10 }} minTickGap={30} />
                <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={80} />
                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} width={80} />
                <Tooltip
                    cursor={{ fill: 'rgba(0,0,0,0.04)' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" />
                {barKeys.map((key, index) => (
                    <Bar key={key} yAxisId="left" dataKey={key} maxBarSize={40} fill={colors[index % colors.length]} />
                ))}
                {lineKeys.map((key, index) => (
                    <Line key={key} yAxisId="right" type="monotone" dataKey={key} stroke={colors[(barKeys.length + index) % colors.length]} strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                ))}
            </ComposedChart>
        </ResponsiveContainer>
    );
}

export function DonutChart({ data, nameKey, dataKey, centerLabel }: { data: any[], nameKey: string, dataKey: string, centerLabel?: string }) {
    const validData = data.filter(item => item[dataKey] > 0);

    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={validData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={3}
                    dataKey={dataKey}
                    nameKey={nameKey}
                    labelLine={false}
                >
                    {validData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                {centerLabel && (
                    <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" style={{ fontSize: '1.2rem', fontWeight: 600, fill: '#334155' }}>
                        {centerLabel}
                    </text>
                )}
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" verticalAlign="bottom" height={36}/>
            </PieChart>
        </ResponsiveContainer>
    );
}

export function ScatterBubbleChart({ data, xAxis, yAxis, zAxis, colors = COLORS }: { data: any[], xAxis: { dataKey: string, name: string, unit?: string }, yAxis: { dataKey: string, name: string, unit?: string }, zAxis: { dataKey: string, range: [number, number], name?: string }, colors?: string[] }) {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" dataKey={xAxis.dataKey} name={xAxis.name} unit={xAxis.unit} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis type="number" dataKey={yAxis.dataKey} name={yAxis.name} unit={yAxis.unit} tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} width={80} />
                <ZAxis type="number" dataKey={zAxis.dataKey} range={zAxis.range} name={zAxis.name} />
                <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }} 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} 
                />
                <Scatter name="Data" data={data} fill={colors[0]}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={colors[index % colors.length]} fillOpacity={0.8} />
                    ))}
                </Scatter>
            </ScatterChart>
        </ResponsiveContainer>
    );
}

