import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({ component: ResetPasswordPage });

function ResetPasswordPage() {
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" || session) setReady(true);
    });

    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      if (data.session) setReady(true);
      if (sessionError) setError("O link é inválido ou expirou. Solicite uma nova recuperação.");
      setChecking(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password.length < 8) {
      setError("Use uma senha com pelo menos 8 caracteres.");
      return;
    }
    if (password !== confirm) {
      setError("As senhas não coincidem.");
      return;
    }

    setBusy(true);
    try {
      const { error: updateError } = await supabase.auth.updateUser({ password });
      if (updateError) throw updateError;
      setDone(true);
      await supabase.auth.signOut();
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Não foi possível alterar a senha.");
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
        <LockKeyhole className="mb-4 text-lime-300" size={30} />
        <h1 className="text-2xl font-black">Nova senha</h1>
        {checking ? (
          <p className="mt-4 text-slate-400">Validando link de recuperação...</p>
        ) : done ? (
          <div role="status" className="mt-6 space-y-4 text-sm text-lime-200">
            <p>Senha alterada com sucesso. Sua conta de administrador continua a mesma.</p>
            <Link to="/" className="inline-flex rounded-xl bg-lime-300 px-5 py-3 font-bold text-slate-950">Entrar no jogo</Link>
          </div>
        ) : !ready ? (
          <p role="alert" className="mt-4 text-sm text-red-300">
            Não foi possível validar este link. Solicite um novo e abra o e-mail mais recente.
          </p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <input
              required
              type="password"
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Nova senha (mínimo 8 caracteres)"
              className="w-full rounded-xl border border-white/10 bg-[#0a1320] px-4 py-3 outline-none"
            />
            <input
              required
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              placeholder="Confirme a nova senha"
              className="w-full rounded-xl border border-white/10 bg-[#0a1320] px-4 py-3 outline-none"
            />
            {error && <p role="alert" className="text-sm text-red-300">{error}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-lime-300 py-3 font-bold text-slate-950 disabled:opacity-50"
            >
              {busy ? "SALVANDO..." : "ALTERAR SENHA"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
