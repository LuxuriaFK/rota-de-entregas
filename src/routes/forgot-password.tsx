import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeft, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/forgot-password")({ component: ForgotPasswordPage });

const RESET_URL = "https://rotadeentregas-neon.vercel.app/reset-password";

function getFriendlyError(error: unknown) {
  const message = error instanceof Error ? error.message : "";
  if (/rate.?limit|too many requests|429/i.test(message)) {
    return "O Supabase limitou temporariamente os pedidos de recuperação. Aguarde pelo menos 60 minutos antes de tentar novamente e não solicite vários links seguidos.";
  }
  if (/redirect|url not allowed|not whitelisted/i.test(message)) {
    return "O endereço de recuperação ainda não está autorizado no Supabase. É necessário liberar a URL do jogo nas configurações de redirecionamento.";
  }
  return message || "Não foi possível enviar o e-mail. Tente novamente mais tarde.";
}

function ForgotPasswordPage() {
  const [email, setEmail] = useState("jhon.holister336@gmail.com");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const { error: requestError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: RESET_URL,
      });
      if (requestError) throw requestError;
      setSent(true);
    } catch (requestError) {
      setError(getFriendlyError(requestError));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080e18] px-4 text-white">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#101a28] p-8">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400">
          <ArrowLeft size={16} /> Voltar ao login
        </Link>
        <Mail className="mb-4 text-lime-300" size={30} />
        <h1 className="text-2xl font-black">Recuperar senha</h1>
        <p className="mt-2 text-sm text-slate-400">
          Informe o e-mail da conta. O link será aberto diretamente no DRIVE ENTREGAS BR.
        </p>
        {sent ? (
          <div role="status" className="mt-6 rounded-xl bg-lime-300/10 p-4 text-sm text-lime-200">
            Se o e-mail estiver cadastrado, as instruções serão enviadas. Confira também o spam e use somente o link mais recente.
          </div>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block text-sm text-slate-300">
              E-mail
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/10 bg-[#0a1320] px-4 py-3 outline-none"
              />
            </label>
            {error && <p role="alert" className="rounded-xl bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-lime-300 py-3 font-bold text-slate-950 disabled:opacity-50"
            >
              {busy ? "ENVIANDO..." : "ENVIAR LINK DE RECUPERAÇÃO"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
