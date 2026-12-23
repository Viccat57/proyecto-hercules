import { createContext, useContext, useState, type ReactNode } from 'react';

// Colores fijos, iguales en ambos temas (baldosas y gris de pestañas inactivas).
export const colors = {
  negro: '#000000', blanco: '#FFFFFF', claro: '#F2F2F2',
  medio: '#B8B8B8', oscuro: '#7A7A7A', gris: '#9A9A9A',
};
export const space = { xs: 6, s: 8, m: 14, l: 24 };

// Colores que cambian según el tema.
const paletas = {
  oscuro: { fondo: '#0D0D0D', texto: '#FFFFFF', linea: '#2A2A2A', panel: '#2A2A2A' },
  claro: { fondo: '#FFFFFF', texto: '#000000', linea: '#DDDDDD', panel: '#EEEEEE' },
};
export type Modo = keyof typeof paletas;

type Valor = { t: (typeof paletas)[Modo]; modo: Modo; alternar: () => void };
const Ctx = createContext<Valor | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useState<Modo>('oscuro');
  const alternar = () => setModo((m) => (m === 'oscuro' ? 'claro' : 'oscuro'));
  return <Ctx.Provider value={{ t: paletas[modo], modo, alternar }}>{children}</Ctx.Provider>;
}

export function useTema() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useTema debe usarse dentro de ThemeProvider');
  return v;
}
