import { createFileRoute, Link } from "@tanstack/react-router";
import { Truck, Package, MapPin, User, Wallet } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

function Dashboard() {
  return (
    &lt;div className="min-h-screen bg-slate-950 text-slate-50 pb-20 md:pb-0"&gt;
      {/* Header */}
      &lt;header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10"&gt;
        &lt;div className="container mx-auto px-4 py-4 flex items-center justify-between"&gt;
          &lt;div className="flex items-center gap-3"&gt;
            &lt;div className="h-10 w-10 rounded-lg bg-lime-400 flex items-center justify-center"&gt;
              &lt;Truck className="h-6 w-6 text-slate-950" /&gt;
            &lt;/div&gt;
            &lt;div&gt;
              &lt;h1 className="text-xl font-bold text-lime-400"&gt;DRIVE ENTREGAS&lt;/h1&gt;
              &lt;p className="text-xs text-slate-400"&gt;Sistema de Gestão de Entregas&lt;/p&gt;
            &lt;/div&gt;
          &lt;/div&gt;
          &lt;Button variant="outline" size="sm" className="border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-slate-950"&gt;
            Entrar
          &lt;/Button&gt;
        &lt;/div&gt;
      &lt;/header&gt;

      {/* Main Content */}
      &lt;main className="container mx-auto px-4 py-6 max-w-7xl"&gt;
        {/* Alert Banner */}
        &lt;div className="mb-6 rounded-lg border border-amber-500/50 bg-amber-500/10 p-4"&gt;
          &lt;div className="flex items-start gap-3"&gt;
            &lt;Package className="h-5 w-5 text-amber-400 mt-0.5" /&gt;
            &lt;div&gt;
              &lt;h3 className="font-semibold text-amber-400"&gt;Modo Demonstração&lt;/h3&gt;
              &lt;p className="text-sm text-slate-300 mt-1"&gt;
                Os dados exibidos são fictícios para fins de demonstração. Configure o Supabase para dados reais.
              &lt;/p&gt;
            &lt;/div&gt;
          &lt;/div&gt;
        &lt;/div&gt;

        {/* Balance Cards */}
        &lt;div className="grid gap-4 md:grid-cols-3 mb-6"&gt;
          &lt;Card className="bg-slate-900 border-slate-800"&gt;
            &lt;CardHeader className="pb-3"&gt;
              &lt;CardDescription className="text-slate-400"&gt;Saldo Disponível&lt;/CardDescription&gt;
              &lt;CardTitle className="text-3xl text-lime-400"&gt;R$ 2.450,00&lt;/CardTitle&gt;
            &lt;/CardHeader&gt;
            &lt;CardContent&gt;
              &lt;Badge variant="outline" className="border-lime-400/50 text-lime-400"&gt;
                &lt;Wallet className="h-3 w-3 mr-1" /&gt;
                Demo
              &lt;/Badge&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;

          &lt;Card className="bg-slate-900 border-slate-800"&gt;
            &lt;CardHeader className="pb-3"&gt;
              &lt;CardDescription className="text-slate-400"&gt;Entregas Hoy&lt;/CardDescription&gt;
              &lt;CardTitle className="text-3xl text-white"&gt;12&lt;/CardTitle&gt;
            &lt;/CardHeader&gt;
            &lt;CardContent&gt;
              &lt;Badge variant="outline" className="border-amber-400/50 text-amber-400"&gt;
                &lt;Package className="h-3 w-3 mr-1" /&gt;
                3 Pendentes
              &lt;/Badge&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;

          &lt;Card className="bg-slate-900 border-slate-800"&gt;
            &lt;CardHeader className="pb-3"&gt;
              &lt;CardDescription className="text-slate-400"&gt;Recompensas Acumuladas&lt;/CardDescription&gt;
              &lt;CardTitle className="text-3xl text-amber-400"&gt;R$ 180,00&lt;/CardTitle&gt;
            &lt;/CardHeader&gt;
            &lt;CardContent&gt;
              &lt;Badge variant="outline" className="border-amber-400/50 text-amber-400"&gt;
                Nível 3
              &lt;/Badge&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;
        &lt;/div&gt;

        {/* Quick Actions */}
        &lt;div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-6"&gt;
          &lt;Card className="bg-slate-900 border-slate-800 hover:border-lime-400/50 transition-colors cursor-pointer"&gt;
            &lt;CardContent className="pt-6"&gt;
              &lt;div className="flex items-center gap-3"&gt;
                &lt;div className="h-12 w-12 rounded-lg bg-lime-400/10 flex items-center justify-center"&gt;
                  &lt;Package className="h-6 w-6 text-lime-400" /&gt;
                &lt;/div&gt;
                &lt;div&gt;
                  &lt;h3 className="font-semibold text-white"&gt;Entregas&lt;/h3&gt;
                  &lt;p className="text-sm text-slate-400"&gt;Gerenciar entregas&lt;/p&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;

          &lt;Card className="bg-slate-900 border-slate-800 hover:border-lime-400/50 transition-colors cursor-pointer"&gt;
            &lt;CardContent className="pt-6"&gt;
              &lt;div className="flex items-center gap-3"&gt;
                &lt;div className="h-12 w-12 rounded-lg bg-blue-400/10 flex items-center justify-center"&gt;
                  &lt;MapPin className="h-6 w-6 text-blue-400" /&gt;
                &lt;/div&gt;
                &lt;div&gt;
                  &lt;h3 className="font-semibold text-white"&gt;Mapa&lt;/h3&gt;
                  &lt;p className="text-sm text-slate-400"&gt;Ver rota&lt;/p&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;

          &lt;Card className="bg-slate-900 border-slate-800 hover:border-lime-400/50 transition-colors cursor-pointer"&gt;
            &lt;CardContent className="pt-6"&gt;
              &lt;div className="flex items-center gap-3"&gt;
                &lt;div className="h-12 w-12 rounded-lg bg-purple-400/10 flex items-center justify-center"&gt;
                  &lt;Truck className="h-6 w-6 text-purple-400" /&gt;
                &lt;/div&gt;
                &lt;div&gt;
                  &lt;h3 className="font-semibold text-white"&gt;Garagem&lt;/h3&gt;
                  &lt;p className="text-sm text-slate-400"&gt;Veículos&lt;/p&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;

          &lt;Card className="bg-slate-900 border-slate-800 hover:border-lime-400/50 transition-colors cursor-pointer"&gt;
            &lt;CardContent className="pt-6"&gt;
              &lt;div className="flex items-center gap-3"&gt;
                &lt;div className="h-12 w-12 rounded-lg bg-amber-400/10 flex items-center justify-center"&gt;
                  &lt;User className="h-6 w-6 text-amber-400" /&gt;
                &lt;/div&gt;
                &lt;div&gt;
                  &lt;h3 className="font-semibold text-white"&gt;Perfil&lt;/h3&gt;
                  &lt;p className="text-sm text-slate-400"&gt;Configurações&lt;/p&gt;
                &lt;/div&gt;
              &lt;/div&gt;
            &lt;/CardContent&gt;
          &lt;/Card&gt;
        &lt;/div&gt;

        {/* Recent Activity */}
        &lt;Card className="bg-slate-900 border-slate-800"&gt;
          &lt;CardHeader&gt;
            &lt;CardTitle className="text-white"&gt;Atividade Recente&lt;/CardTitle&gt;
            &lt;CardDescription className="text-slate-400"&gt;
              Últimas entregas concluídas
            &lt;/CardDescription&gt;
          &lt;/CardHeader&gt;
          &lt;CardContent&gt;
            &lt;div className="space-y-3"&gt;
              {[1, 2, 3].map((i) =&gt; (
                &lt;div key={i} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0"&gt;
                  &lt;div className="flex items-center gap-3"&gt;
                    &lt;div className="h-2 w-2 rounded-full bg-lime-400" /&gt;
                    &lt;span className="text-sm text-slate-300"&gt;Entrega #{1234 + i} concluída&lt;/span&gt;
                  &lt;/div&gt;
                  &lt;Badge variant="outline" className="border-lime-400/50 text-lime-400 text-xs"&gt;
                    R$ {(15 + i * 5).toFixed(2)}
                  &lt;/Badge&gt;
                &lt;/div&gt;
              ))}
            &lt;/div&gt;
          &lt;/CardContent&gt;
        &lt;/Card&gt;
      &lt;/main&gt;

      {/* Mobile Bottom Navigation */}
      &lt;nav className="fixed bottom-0 left-0 right-0 border-t border-slate-800 bg-slate-900/95 backdrop-blur-sm md:hidden safe-area-inset-bottom"&gt;
        &lt;div className="grid grid-cols-5 gap-1 p-2"&gt;
          &lt;Link to="/" className="flex flex-col items-center gap-1 p-2 rounded-lg bg-lime-400/10 text-lime-400"&gt;
            &lt;Truck className="h-5 w-5" /&gt;
            &lt;span className="text-xs"&gt;Início&lt;/span&gt;
          &lt;/Link&gt;
          &lt;Link to="/entregas" className="flex flex-col items-center gap-1 p-2 rounded-lg text-slate-400 hover:text-slate-50"&gt;
            &lt;Package className="h-5 w-5" /&gt;
            &lt;span className="text-xs"&gt;Entregas&lt;/span&gt;
          &lt;/Link&gt;
          &lt;Link to="/mapa" className="flex flex-col items-center gap-1 p-2 rounded-lg text-slate-400 hover:text-slate-50"&gt;
            &lt;MapPin className="h-5 w-5" /&gt;
            &lt;span className="text-xs"&gt;Mapa&lt;/span&gt;
          &lt;/Link&gt;
          &lt;Link to="/garagem" className="flex flex-col items-center gap-1 p-2 rounded-lg text-slate-400 hover:text-slate-50"&gt;
            &lt;Truck className="h-5 w-5" /&gt;
            &lt;span className="text-xs"&gt;Garagem&lt;/span&gt;
          &lt;/Link&gt;
          &lt;Link to="/perfil" className="flex flex-col items-center gap-1 p-2 rounded-lg text-slate-400 hover:text-slate-50"&gt;
            &lt;User className="h-5 w-5" /&gt;
            &lt;span className="text-xs"&gt;Perfil&lt;/span&gt;
          &lt;/Link&gt;
        &lt;/div&gt;
      &lt;/nav&gt;
    &lt;/div&gt;
  );
}
