import { useEffect, useState } from "react";
import { acceptGymNotice, fetchGymNotice, loginGym, logoutGym, markGymNoticeSeen, type GymNotice } from "./gym.client";
import { GymHomePage } from "./GymHomePage";
import { GymLoginScreen } from "./components/GymLoginScreen";
import { PaymentDueNotice } from "./components/PaymentDueNotice";
import { clearGymSession, loadGymSession, saveGymSession, type GymSession } from "./gym.session";

// "vistaprevia" es un usuario de prueba para ver el cartel: le sale siempre,
// sin depender de Scrum.
const PREVIEW_USERNAME = "vistaprevia";

// Login con usuario y contraseña desde 30/09/2026 (antes "pasaba
// directo" en fase de pruebas).
export function GymApp() {
  const [session, setSession] = useState<GymSession | null>(loadGymSession);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [notice, setNotice] = useState<GymNotice | null>(null);

  // Avisos de cuota (11/12/2026): se activan desde Scrum (Clientes) con
  // "Recordar" (faltan 2 dias) o "Vencido". Al entrar se pregunta si hay uno
  // activo; sale la ventana con los datos de Prex y "Aceptar" lo apaga en el
  // servidor (no vuelve a salir).
  useEffect(() => {
    if (!session) {
      setNotice(null);
      return;
    }
    const isPreview = session.user.username.toLowerCase() === PREVIEW_USERNAME;
    if (isPreview) {
      setNotice({ active: true, kind: "overdue", dueDate: null });
      return;
    }
    let cancelled = false;
    fetchGymNotice()
      .then((result) => {
        if (cancelled || !result.active) return;
        setNotice(result);
        void markGymNoticeSeen();
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [session]);

  async function handleLogin(username: string, password: string) {
    setIsLoggingIn(true);
    setLoginError(null);
    try {
      const next = await loginGym(username, password);
      saveGymSession(next);
      setSession(next);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : "No se pudo iniciar sesión.");
    } finally {
      setIsLoggingIn(false);
    }
  }

  function handleLogout() {
    void logoutGym();
    clearGymSession();
    setNotice(null);
    setSession(null);
  }

  function handleSessionExpired() {
    clearGymSession();
    setSession(null);
    setLoginError("Tu sesión venció. Volvé a iniciar sesión.");
  }

  function handleAcceptNotice() {
    const isPreview = session?.user.username.toLowerCase() === PREVIEW_USERNAME;
    if (!isPreview) void acceptGymNotice();
    setNotice(null);
  }

  if (!session) {
    return (
      <GymLoginScreen
        onLogin={(username, password) => void handleLogin(username, password)}
        isLoading={isLoggingIn}
        error={loginError}
      />
    );
  }

  return (
    <>
      {notice && <PaymentDueNotice kind={notice.kind} dueDate={notice.dueDate} onClose={handleAcceptNotice} />}
      {/* Aviso de turnos (modal que cubre la pantalla): solo Ale Gym. */}
      <GymHomePage
        userName={session.user.fullName ?? session.user.username}
        workspaceKey={session.user.workspaceKey}
        onLogout={handleLogout}
        onSessionExpired={handleSessionExpired}
      />
    </>
  );
}
