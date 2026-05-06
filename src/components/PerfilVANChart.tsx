import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useMemo } from 'react';

interface PerfilVANChartProps {
  inversion: number;
  flujos: number[];
}

export function PerfilVANChart({ inversion, flujos }: PerfilVANChartProps) {
  const data = useMemo(() => {
    const points = [];
    for (let k = 0; k <= 100; k += 5) {
      const rate = k / 100;
      let van = -inversion;
      flujos.forEach((f, t) => {
        van += f / Math.pow(1 + rate, t + 1);
      });
      points.push({ k: (rate * 100).toFixed(0), van });
    }
    return points;
  }, [inversion, flujos]);

  return (
    <div className="h-[300px] w-full bg-slate-900/50 border border-slate-800 rounded-xl p-4">
      <h4 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Perfil del VAN (VAN vs Tasa k)</h4>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
          <XAxis 
            dataKey="k" 
            stroke="#94a3b8" 
            fontSize={12} 
            tickFormatter={(val) => `${val}%`}
          />
          <YAxis 
            stroke="#94a3b8" 
            fontSize={12} 
            tickFormatter={(val) => `${(val / 1000).toFixed(0)}k`} 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#f1f5f9' }}
            itemStyle={{ color: '#60a5fa' }}
            formatter={(value: number) => [`${value.toFixed(2)} €`, 'VAN']}
            labelFormatter={(label) => `Tasa: ${label}%`}
          />
          <ReferenceLine y={0} stroke="#64748b" strokeWidth={2} />
          <Line 
            type="monotone" 
            dataKey="van" 
            stroke="#3b82f6" 
            strokeWidth={3} 
            dot={{ fill: '#3b82f6', r: 4 }}
            activeDot={{ r: 6, stroke: '#60a5fa', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-center gap-6 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Curva de Valor Actual Neto</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-[2px] bg-slate-500" />
          <span className="text-[10px] text-slate-400 uppercase tracking-tighter">Punto de Equilibrio (TIR)</span>
        </div>
      </div>
    </div>
  );
}
