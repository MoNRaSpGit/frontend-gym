import { useEffect, useRef, useState } from "react";
import { GYM_THEMES, loadGymTheme, saveGymTheme, type GymTheme } from "../gym.theme";

interface Props {
  userName: string;
  onLogout: () => void;
}

// Menu del usuario (arriba a la derecha): Apariencia y Cerrar sesion.
export function GymUserMenu({ userName, onLogout }: Props) {
  const [open, setOpen] = useState(false);
  const [showThemes, setShowThemes] = useState(false);
  const [theme, setTheme] = useState<GymTheme>(loadGymTheme);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handleOutside(event: PointerEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, [open]);

  function chooseTheme(next: GymTheme) {
    setTheme(next);
    saveGymTheme(next);
  }

  return (
    <div className="gym-user-menu" ref={menuRef}>
      <button
        type="button"
        className="gym-header-user gym-user-menu-trigger"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
      >
        <span className="gym-header-avatar">{userName.charAt(0).toUpperCase()}</span>
        <span>{userName}</span>
        <span className="gym-user-menu-caret" aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <div className="gym-user-menu-list" role="menu">
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              setShowThemes(true);
            }}
          >
            🎨 Apariencia
          </button>
          <button type="button" role="menuitem" className="gym-user-menu-logout" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      )}

      {showThemes && (
        <div className="gym-theme-backdrop" onClick={() => setShowThemes(false)}>
          <div className="gym-theme-panel" role="dialog" aria-label="Apariencia" onClick={(event) => event.stopPropagation()}>
            <h2>Apariencia</h2>
            <p className="gym-hint">Elegí cómo se ve la app en este equipo.</p>
            <div className="gym-theme-grid">
              {GYM_THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={item.id === theme ? "gym-theme-option gym-theme-option--active" : "gym-theme-option"}
                  onClick={() => chooseTheme(item.id)}
                  aria-pressed={item.id === theme}
                >
                  <span className="gym-theme-preview" style={{ background: item.colors[0] }}>
                    <span style={{ background: item.colors[1] }} />
                    <span style={{ background: item.colors[2] }} />
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <button type="button" className="gym-primary-button" onClick={() => setShowThemes(false)}>
              Listo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
