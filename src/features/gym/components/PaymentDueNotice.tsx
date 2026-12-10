interface Props {
  onClose: () => void;
}

// Aviso de cuota (10/12/2026, pedido explicito): ventana que cubre la
// pantalla al entrar, solo para el cliente que este en PAYMENT_DUE_WORKSPACES
// (GymApp.tsx). Sale una vez por visita; se saca de la lista cuando pague.
export function PaymentDueNotice({ onClose }: Props) {
  return (
    <div className="gym-theme-backdrop" role="dialog" aria-modal="true" aria-label="Aviso de cuota">
      <div className="gym-theme-panel gym-payment-notice">
        <p>
          Estimado cliente, según nuestros registros la cuota del servicio vence hoy. <span aria-hidden="true">📅</span>
        </p>
        <p>Para abonar, le dejamos los datos de nuestra cuenta Prex:</p>
        <p className="gym-payment-notice-data">
          <span>
            Titular: <strong>Juan Suarez</strong>
          </span>
          <span>
            Cuenta Prex: <strong>1853924</strong>
          </span>
        </p>
        <p>Muchas gracias.</p>
        <button type="button" className="gym-primary-button" onClick={onClose}>
          Entendido
        </button>
      </div>
    </div>
  );
}
