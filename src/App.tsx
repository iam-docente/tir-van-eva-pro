import { motion } from 'motion/react';
import { 
  BarChart3, 
  Code2, 
  Cpu, 
  Database, 
  Info, 
  PlayCircle, 
  ShieldCheck, 
  Terminal, 
  TrendingUp, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { Formula } from './components/Formula';
import { CalculadoraVAN } from './components/CalculadoraVAN';
import { PerfilVANChart } from './components/PerfilVANChart';
import { Quiz } from './components/Quiz';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.2 } }
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-blue-500/30">
      {/* Hero Section */}
      <header className="relative py-20 px-6 overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 z-0 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
          <div className="grid grid-cols-10 grid-rows-10 h-full w-full">
            {Array.from({ length: 100 }).map((_, i) => (
              <div key={i} className="border-[0.5px] border-blue-500/10"></div>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div 
            initial="hidden" 
            animate="visible" 
            variants={stagger}
            className="space-y-4"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
              <Zap className="w-3 h-3" /> Curso Avanzado de Finanzas para IT
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-bold tracking-tight text-white">
              Guía Maestra de <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">VAN y TIR</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl text-slate-400 max-w-2xl leading-relaxed">
              Domina la evaluación económica de proyectos de software. Aprende a decidir como un Ingeniero Senior: ROI, Algoritmos de Newton-Raphson y Riqueza Incremental.
            </motion.p>
          </motion.div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto py-16 px-6 space-y-32">
        
        {/* Módulo 0: El Why del Ingeniero */}
        <section id="module-0" className="scroll-mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <Cpu className="w-6 h-6 text-emerald-400" />
                </div>
                <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Módulo 0: El "Why" del Ingeniero</h2>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6">
                Como ingeniero informático, no solo construyes sistemas; diseñas activos económicos. Cada decisión tiene un coste de oportunidad.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Database, title: "Infraestructura", desc: "¿On-premise o Cloud? Compara el CAPEX vs OPEX." },
                  { icon: Zap, title: "Lanzamiento MVP", desc: "Evalúa si una iteración temprana justifica los flujos de caja futuros." },
                  { icon: ShieldCheck, title: "Refactorización", desc: "Calcula el valor presente de evitar fallos críticos en el sistema." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors">
                    <item.icon className="w-5 h-5 text-blue-400 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-100">{item.title}</h4>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 relative group overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent"></div>
               <div className="relative space-y-4">
                  <div className="text-sm font-mono text-blue-400 mb-2">// La Analogía Maestra</div>
                  <blockquote className="text-xl italic text-slate-300 leading-relaxed">
                    "La TIR es como el <span className="text-blue-400">rendimiento</span> de un algoritmo (su complejidad O(n)); el VAN es el <span className="text-emerald-400">valor total</span> que la ejecución de ese algoritmo aporta a la empresa."
                  </blockquote>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-mono italic">
                    — Engineering Financial Handbook
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Módulo 1: Fundamentos */}
        <section id="module-1" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <TrendingUp className="w-6 h-6 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Módulo 1: El Valor del Dinero</h2>
          </div>
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-400 mb-6">
              El principio básico: Un Euro hoy vale más que un Euro mañana. En ingeniería, esto es el "Time Decay" del capital.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                <Formula tex="C \times (1 + i)^t" displayMode className="text-blue-400 text-xl" />
                <p className="text-center text-xs mt-3 text-slate-500 uppercase tracking-widest font-bold">Valor Futuro</p>
              </div>
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                <Formula tex="VP = \frac{FC_t}{(1 + k)^t}" displayMode className="text-emerald-400 text-xl" />
                <p className="text-center text-xs mt-3 text-slate-500 uppercase tracking-widest font-bold">Valor Presente</p>
              </div>
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-center items-center">
                <span className="text-white text-xl font-bold font-mono">k = Tasa k</span>
                <p className="text-center text-xs mt-3 text-slate-500 uppercase tracking-widest font-bold">Costo de Oportunidad</p>
              </div>
            </div>
          </div>
          <Quiz 
            question="Si la tasa de descuento (k) aumenta, ¿qué sucede con el Valor Presente de un flujo de caja futuro?"
            options={["Aumenta", "Disminuye", "Permanece igual"]}
            correctIndex={1}
            explanation="Dado que k está en el denominador de la fórmula de descuento, un aumento en el denominador reduce el valor total de la fracción. El dinero futuro vale menos hoy si la exigencia de rentabilidad es mayor."
          />
        </section>

        {/* Módulo 2: El VAN */}
        <section id="module-2" className="scroll-mt-20 space-y-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                <Zap className="w-6 h-6 text-indigo-400" />
              </div>
              <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Módulo 2: El VAN (NPV) - La Riqueza Neta</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
              <div className="lg:col-span-2 space-y-6">
                <p className="text-slate-400 leading-relaxed">
                  El VAN es la métrica de <span className="text-white font-bold">Riqueza Absoluta</span>. Representa cuántos euros adicionales sumaremos al patrimonio tras descontar la inversión inicial y los flujos esperados.
                </p>
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
                  <Formula tex="VAN = -I_0 + \sum_{t=1}^{n} \frac{FC_t}{(1+k)^t}" displayMode className="text-white" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-emerald-400 font-bold">VAN &gt; 0</span>
                    <span className="text-slate-400">Aceptar (Crea Valor)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-rose-400 font-bold">VAN &lt; 0</span>
                    <span className="text-slate-400">Rechazar (Destruye Valor)</span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-3">
                <CalculadoraVAN />
              </div>
            </div>
          </div>
        </section>

        {/* Módulo 3: La TIR */}
        <section id="module-3" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/20">
              <PlayCircle className="w-6 h-6 text-rose-400" />
            </div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Módulo 3: La TIR (IRR) - El Umbral de Rentabilidad</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="space-y-6">
                <p className="text-slate-400">
                  La TIR es la tasa de descuento que hace que el <span className="text-white font-bold">VAN sea igual a CERO</span>. Es la rentabilidad intrínseca del sistema informático que has diseñado.
                </p>
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-xl">
                  <Formula tex="0 = -I_0 + \sum_{t=1}^{n} \frac{FC_t}{(1+TIR)^t}" displayMode className="text-rose-400" />
                </div>
                <div className="bg-blue-500/5 border border-blue-500/20 p-6 rounded-2xl">
                  <h4 className="flex items-center gap-2 text-blue-400 font-bold mb-2 text-sm uppercase">
                    <Info className="w-4 h-4" /> Nota Algorítmica
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed italic">
                    A diferencia del VAN, la TIR no se puede "despejar" algebraicamente de forma directa. Los ingenieros utilizamos el método de <span className="text-blue-300">Newton-Raphson</span>, un algoritmo iterativo que encuentra la raíz de la función f(k) = VAN.
                  </p>
                </div>
             </div>
             <div className="space-y-6">
                <PerfilVANChart inversion={3000} flujos={[2000, 4000, 5000]} />
                <p className="text-xs text-center text-slate-500">
                  Observa cómo la curva corta el eje horizontal (VAN=0). Ese punto de intersección es la <span className="text-blue-400 font-bold">TIR</span>.
                </p>
             </div>
          </div>
        </section>

        {/* Módulo 4: El Conflicto de Selección */}
        <section id="module-4" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/20">
              <BarChart3 className="w-6 h-6 text-orange-400" />
            </div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Módulo 4: El Conflicto - VAN vs TIR</h2>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-8">
            <p className="text-slate-400">
              En proyectos <span className="italic">mutuamente excluyentes</span> (ej. elegir entre dos lenguajes de programación para el backend), el VAN y la TIR pueden chocar. 
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl relative">
                <div className="absolute top-4 right-4 bg-blue-500/20 text-blue-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">Proyecto A</div>
                <h4 className="font-bold text-slate-200 mb-4">Algoritmo Optimizado</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Inversión</span>
                    <span className="text-slate-300">1.000 €</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-500">TIR</span>
                    <span className="text-blue-400 font-bold">100%</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-500">VAN (10%)</span>
                    <span className="text-slate-300">818 €</span>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl relative">
                <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono">Proyecto B</div>
                <h4 className="font-bold text-slate-200 mb-4">Escalado Infraestructura</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Inversión</span>
                    <span className="text-slate-300">10.000 €</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-500">TIR</span>
                    <span className="text-rose-400 font-bold">50%</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-500">VAN (10%)</span>
                    <span className="text-emerald-400 font-bold">3.636 €</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-l-4 border-emerald-500 bg-emerald-500/5 rounded-r-2xl">
              <h4 className="font-bold text-emerald-400 mb-2">Regla de Oro: El VAN es el Rey</h4>
              <p className="text-sm text-slate-400">
                Aunque el Proyecto A tiene una TIR superior (mejor eficiencia), el Proyecto B genera 4 veces más riqueza absoluta. Siempre elige maximizar el <span className="text-emerald-400 font-bold">VAN</span>.
              </p>
            </div>
          </div>
        </section>

        {/* Módulo 5: Modelos Pro */}
        <section id="module-5" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <ShieldCheck className="w-6 h-6 text-yellow-400" />
            </div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Módulo 5: Modelos Pro (WACC & CAPM)</h2>
          </div>
          
          <div className="prose prose-invert max-w-none">
            <p className="text-slate-400 mb-8">
              ¿De dónde sale la tasa <Formula tex="k" />? Un ingeniero senior no la elige al azar. Utilizamos modelos de valoración de activos.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-900/80 transition-all">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500" /> WACC
                </h3>
                <Formula tex="WACC = \frac{E}{V} k_e + \frac{D}{V} k_d (1-t)" displayMode className="text-lg" />
                <p className="text-sm text-slate-500 mt-4 italic font-light">Coste Medio Ponderado del Capital: Mezcla de deuda propia y ajena.</p>
              </div>
              <div className="p-8 bg-slate-900 border border-slate-800 rounded-2xl hover:bg-slate-900/80 transition-all">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500" /> CAPM
                </h3>
                <Formula tex="k_e = R_f + \beta (R_m - R_f)" displayMode className="text-lg" />
                <p className="text-sm text-slate-500 mt-4 italic font-light">Modelo de Valoración de Activos: Ajustado por el riesgo sistémico (Beta).</p>
              </div>
            </div>
          </div>
        </section>

        {/* Módulo 6: Sandbox de Código */}
        <section id="module-6" className="scroll-mt-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 rounded-lg bg-blue-400/10 border border-blue-400/20 text-blue-400">
               <Terminal className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-white uppercase tracking-wider">Módulo 6: Sandbox de Código (Python)</h2>
          </div>
          
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl relative">
            <div className="bg-slate-800 px-4 py-2 border-b border-slate-700 flex justify-between items-center text-xs text-slate-400 font-mono">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <span>valuation_engine.py</span>
            </div>
            <pre className="p-6 text-sm overflow-x-auto text-blue-200 font-mono leading-relaxed bg-slate-950">
              <code>{`# Motor de Evaluación de Proyectos Informáticos
def van(flujos, k):
    """Calcula el VAN dadas las proyecciones y tasa k"""
    return sum(f / (1 + k)**t for t, f in enumerate(flujos))

def tir(flujos, seed=0.1, tol=1e-6):
    """Implementa Newton-Raphson para encontrar el break-even point"""
    k = seed
    for _ in range(100):
        # f(k) = VAN
        f_val = van(flujos, k)
        # f'(k) = derivación de la serie
        f_deriv = sum(-t * f / (1 + k)**(t + 1) for t, f in enumerate(flujos) if t > 0)
        next_k = k - f_val / f_deriv
        if abs(next_k - k) < tol:
            return next_k
        k = next_k
    return k

# MVP Data: App Organización de Tareas
flujos = [-3000, 2000, 4000, 5000]
k_exigida = 0.18

print(f"VAN: {van(flujos, k_exigida):.2f}€")
print(f"TIR: {tir(flujos)*100:.2f}%")`}</code>
            </pre>
            <div className="absolute top-20 right-6 opacity-5 pointer-events-none">
              <Code2 className="w-48 h-48 text-white" />
            </div>
          </div>
        </section>

      </main>

      <footer className="py-20 px-6 border-t border-slate-800 text-center">
        <div className="max-w-5xl mx-auto space-y-6">
          <p className="text-slate-500 font-mono text-sm tracking-wider uppercase">Masterclass Terminada</p>
          <div className="text-3xl font-bold text-white tracking-tight">¿Listo para el siguiente Nivel?</div>
          <p className="text-slate-400 max-w-lg mx-auto">
            Recuerda: Los algoritmos son tu código, pero el VAN es tu éxito empresarial.
          </p>
          <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full transition-all group inline-flex items-center gap-2">
            Descargar Resumen PDF <ArrowRight className="w-4 h-4 group-hover:translate-x-1" />
          </button>
        </div>
      </footer>
    </div>
  );
}
