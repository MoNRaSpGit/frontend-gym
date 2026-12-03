// Apariencia de la app (03/12/2026, pedido explicito): el cliente elige entre
// 4 estilos desde el menu del usuario. Se guarda en este equipo (no en el
// servidor): cada celular/PC recuerda el suyo.
export type GymTheme = "estandar" | "oscuro" | "claro" | "azul" | "rosado";

export const GYM_THEMES: { id: GymTheme; label: string; colors: [string, string, string] }[] = [
  { id: "estandar", label: "Estándar", colors: ["#151a23", "#1e2530", "#e6b325"] },
  { id: "oscuro", label: "Oscuro", colors: ["#050505", "#121212", "#e6b325"] },
  { id: "claro", label: "Claro", colors: ["#f3f4f6", "#ffffff", "#b07d0a"] },
  { id: "azul", label: "Azul", colors: ["#0d1b2e", "#14273f", "#4fb3ff"] },
  { id: "rosado", label: "Rosado", colors: ["#2a1422", "#3a1d30", "#ff6fae"] }
];

const STORAGE_KEY = "frontend-gym.theme";

export function loadGymTheme(): GymTheme {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (GYM_THEMES.some((theme) => theme.id === saved)) return saved as GymTheme;
  } catch {
    // Sin almacenamiento: queda el estandar.
  }
  return "estandar";
}

export function applyGymTheme(theme: GymTheme) {
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  const colors = GYM_THEMES.find((item) => item.id === theme)?.colors;
  if (meta && colors) meta.setAttribute("content", colors[0]);
}

export function saveGymTheme(theme: GymTheme) {
  applyGymTheme(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Se aplica igual en esta visita.
  }
}
