import { createFileRoute } from "@tanstack/react-router";
import { 
  Wallet, 
  Award, 
  Navigation, 
  Clock, 
  ChevronRight,
  Zap
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pb-20">
      {/* Header */}
      <header className="p-6 bg-card border-b border-border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">DRIVE ENTREGAS BR</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Simulador Profissional</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20">
            JD
          </div>
        </div>
        
        {/* Status Toggle Area */}
        <div className="bg-secondary/50 rounded-2xl p-4 flex justify-between items-center border border-border">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse shadow-[0_0_8px_rgba(var(--primary),0.5)]" />
            <span className="text-sm font-semibold tracking-wide uppercase">Disponível</span>
          </div>
          <button className="text-[10px] font-black text-primary px-3 py-1 border border-primary/30 rounded-full hover:bg-primary/10 transition-colors uppercase tracking-tighter">
            Alterar Status
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 space-y-6 overflow-y-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Wallet size={14} className="text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Saldo Total</span>
            </div>
            <div className="text-xl font-black tracking-tight text-primary">R$ 1.250,80</div>
          </div>
          <div className="bg-card p-5 rounded-2xl border border-border shadow-sm">
            <div className="flex items-center gap-2 text-muted-foreground mb-2">
              <Award size={14} className="text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Reputação</span>
            </div>
            <div className="text-xl font-black tracking-tight">Prata III</div>
          </div>
        </div>

        {/* Featured Action Card */}
        <div className="bg-primary/10 border border-primary/20 rounded-3xl p-6 relative overflow-hidden group shadow-inner">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <div className="bg-primary text-primary-foreground p-1 rounded-md">
                <Zap size={14} />
              </div>
              <h3 className="text-lg font-black tracking-tight italic">MODO TURBO</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-4 max-w-[70%] leading-relaxed">
              Alta demanda em sua região. Ganhos extras ativos em rotas de mercado.
            </p>
            <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-black text-xs transition-all active:scale-95 shadow-lg shadow-primary/30 uppercase tracking-widest">
              Abrir Radar
            </button>
          </div>
          <Navigation className="absolute -right-6 -bottom-6 text-primary/10 rotate-12 group-hover:rotate-45 transition-transform duration-700" size={140} />
        </div>

        {/* Activity Section */}
        <div>
          <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="font-black text-sm uppercase tracking-widest italic flex items-center gap-2">
              <Clock size={16} className="text-primary" />
              Histórico Recente
            </h3>
            <button className="text-[10px] font-bold text-muted-foreground uppercase hover:text-foreground">Ver tudo</button>
          </div>
          <div className="space-y-3">
            {[
              { id: 1, title: 'Entrega Finalizada', store: 'Sushi House', value: '+R$ 18,50', time: '14:20', type: 'delivery' },
              { id: 2, title: 'Gorjeta App', store: 'Cliente #882', value: '+R$ 5,00', time: '14:22', type: 'tip' },
              { id: 3, title: 'Abastecimento', store: 'Posto Petrobras', value: '-R$ 45,00', time: '12:15', type: 'expense' },
            ].map((item) => (
              <div key={item.id} className="bg-card/50 p-4 rounded-2xl border border-border flex items-center justify-between hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`h-11 w-11 rounded-xl flex items-center justify-center ${
                    item.type === 'expense' ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-primary'
                  }`}>
                    {item.type === 'delivery' ? <Zap size={20} /> : item.type === 'tip' ? <Wallet size={20} /> : <Clock size={20} />}
                  </div>
                  <div>
                    <div className="text-sm font-black tracking-tight">{item.title}</div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold">{item.store} • {item.time}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-black ${
                    item.type === 'expense' ? 'text-destructive' : 'text-primary'
                  }`}>{item.value}</div>
                  <ChevronRight size={14} className="text-muted-foreground ml-auto mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
