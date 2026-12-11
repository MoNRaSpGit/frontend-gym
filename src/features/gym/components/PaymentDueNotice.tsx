interface Props {
  kind: "reminder" | "overdue" | null;
  dueDate: string | null;
  onClose: () => void;
}

// Avisos de cuota (11/12/2026, pedido explicito): ventana que cubre la
// pantalla al entrar, activada desde Scrum ("Recordar" o "Vencido"). Un solo
// boton, "Aceptar", que la apaga en el servidor (ver GymApp.tsx).
const PREX = { holder: "Juan Suarez", account: "1853924" };

function parseDay(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function shortDate(iso: string) {
  const date = parseDay(iso);
  return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function daysLeft(iso: string) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((parseDay(iso).getTime() - today.getTime()) / 86400000);
}

function headline(kind: Props["kind"], dueDate: string | null) {
  if (kind === "reminder" && dueDate) {
    const left = daysLeft(dueDate);
    const when = left <= 0 ? "hoy" : left === 1 ? "mañana" : `en ${left} días`;
    return `Estimado cliente, le recordamos que la cuota de su servicio vence ${when} (${shortDate(dueDate)}).`;
  }
  if (kind === "reminder") return "Estimado cliente, le recordamos que la cuota de su servicio está próxima a vencer.";
  return dueDate
    ? `Estimado cliente, según nuestros registros la cuota de su servicio se encuentra vencida desde el ${shortDate(dueDate)}.`
    : "Estimado cliente, según nuestros registros la cuota de su servicio se encuentra vencida.";
}

export function PaymentDueNotice({ kind, dueDate, onClose }: Props) {
  return (
    <div className="gym-theme-backdrop" role="dialog" aria-modal="true" aria-label="Aviso sobre su servicio">
      <div className="gym-theme-panel gym-payment-notice">
        <p>
          {headline(kind, dueDate)} <span aria-hidden="true">📅</span>
        </p>
        <p>Para abonar, le dejamos los datos de nuestra cuenta Prex:</p>
        <p className="gym-payment-notice-data">
          <span>
            Titular: <strong>{PREX.holder}</strong>
          </span>
          <span>
            Cuenta Prex: <strong>{PREX.account}</strong>
          </span>
        </p>
        <p>Muchas gracias.</p>
        <button type="button" className="gym-primary-button" onClick={onClose}>
          Aceptar
        </button>
      </div>
    </div>
  );
}
