import { useState, useMemo } from 'react';
import { Formula } from './Formula';
import { Calculator, Plus, Minus, TrendingUp } from 'lucide-react';

export function CalculadoraVAN() {
  const [inversion, setInversion] = useState(3000);
  const [flujos, setFlujos] = useState([2000, 4000, 5000]);
  const [tasaK, setTasaK] = useState(0.18);
  const [impuesto, setImpuesto] = useState(0.20);
  const [aplicarImpuestos, setAplicarImpuestos] = useState(false);

  const results = useMemo(() => {
    const k = tasaK;
    const flujosEfectivos = aplicarImpuestos 
      ? flujos.map(f => f * (1 - impuesto))
      : flujos;
    
    let van = -inversion;
    const vps = flujosEfectivos.map((f, t) => {
      const vp = f / Math.pow(1 + k, t + 1);
      van += vp;
      return vp;
    });

    // TIR Approximation (Newton-Raphson simplified)
    const calculateTIR = (targetFlujos: number[], targetInv: number) => {
      let r = 0.1;
      for (let i = 0; i < 20; i++) {
        let f = -targetInv;
        let df = 0;
        targetFlujos.forEach((val, t) => {
          const power = t + 1;
          f += val / Math.pow(1 + r, power);
          df -= (power * val) / Math.pow(1 + r, power + 1);
        });
        const nextR = r - f / df;
        if (Math.abs(nextR - r) < 0.0001) return nextR;
        r = nextR;
      }
      return r;
    };

    const tirVal = calculateTIR(flujosEfectivos, inversion);

    return { van, vps, flujosEfectivos, tirVal };
  }, [inversion, flujos, tasaK, impuesto, aplicarImpuestos]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-4 flex items-center gap-3">
        <Calculator className="w-6 h-6 text-white" />
        <h3 className="text-lg font-bold text-white tracking-tight">Sandbox Interactiva de Proyectos</h3>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Inversión Inicial (€)</label>
              <input 
                type="number" 
                value={inversion} 
                onChange={e => setInversion(Number(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Tasa de Descuento (k)</label>
              <div className="flex gap-4 items-center">
                <input 
                  type="range" min="0" max="1" step="0.01" 
                  value={tasaK} 
                  onChange={e => setTasaK(Number(e.target.value))}
                  className="flex-1 accent-blue-500"
                />
                <span className="text-blue-400 font-mono w-16 text-right">{(tasaK * 100).toFixed(0)}%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
              <div>
                <span className="block text-sm font-semibold text-slate-200">Impuestos (Corporate Tax)</span>
                <span className="text-xs text-slate-400">Afecta flujos de caja y TIR</span>
              </div>
              <button 
                onClick={() => setAplicarImpuestos(!aplicarImpuestos)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${aplicarImpuestos ? 'bg-blue-600' : 'bg-slate-600'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${aplicarImpuestos ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>
            {aplicarImpuestos && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wider">Tasa Impositiva (%)</label>
                <input 
                  type="number" value={impuesto * 100} 
                  onChange={e => setImpuesto(Number(e.target.value) / 100)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white"
                />
              </div>
            )}
          </div>

          <div className="space-y-4">
            <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">Flujos de Caja Anuales (€)</label>
            <div className="space-y-2">
              {flujos.map((f, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <span className="text-slate-500 font-mono text-sm w-4 italic">t{i+1}</span>
                  <input 
                    type="number" value={f} 
                    onChange={e => {
                      const newF = [...flujos];
                      newF[i] = Number(e.target.value);
                      setFlujos(newF);
                    }}
                    className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white h-9 text-sm"
                  />
                  <button 
                    onClick={() => setFlujos(flujos.filter((_, idx) => idx !== i))}
                    className="p-1 hover:text-rose-500 text-slate-600"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button 
                onClick={() => setFlujos([...flujos, 0])}
                className="w-full flex items-center justify-center gap-2 py-2 mt-2 border border-dashed border-slate-700 rounded-lg text-slate-400 hover:text-blue-400 hover:border-blue-400 transition-all text-sm"
              >
                <Plus className="w-4 h-4" /> Añadir Año
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <div className={`p-6 rounded-2xl border ${results.van >= 0 ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-rose-500/10 border-rose-500/30'}`}>
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold uppercase tracking-widest opacity-70">VAN Final</span>
              {results.van >= 0 ? <TrendingUp className="text-emerald-400" /> : <TrendingUp className="text-rose-400 rotate-180" />}
            </div>
            <div className={`text-3xl font-bold font-mono ${results.van >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {results.van.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
            </div>
            <div className="mt-2 text-xs text-slate-400">
              {results.van >= 0 ? '✓ Proyecto rentable' : '✕ Destrucción de valor'}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-blue-500/10 border border-blue-500/30">
            <div className="text-xs font-bold uppercase tracking-widest opacity-70 text-blue-300 mb-2">TIR del Proyecto</div>
            <div className="text-3xl font-bold font-mono text-blue-400">
              {(results.tirVal * 100).toFixed(2)} %
            </div>
            <div className="mt-2 text-xs text-slate-400">
              Umbral exigido (k): {(tasaK * 100).toFixed(0)}%
            </div>
          </div>
        </div>
        
        <div className="pt-4 border-t border-slate-800">
          <div className="flex flex-wrap gap-2">
            {results.vps.map((vp, i) => (
              <div key={i} className="px-3 py-2 bg-slate-800 rounded-lg border border-slate-700 text-[10px] text-slate-400">
                <span className="block font-bold text-slate-300">VP Periodo {i+1}</span>
                {vp.toFixed(2)} €
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
