import type { Item } from '../../components/lists/ItemList';

// Datos de ejemplo: después vendrán del backend.
export const resumen = { clientes: 6, rutinas: 9, dietas: 3, sinDieta: 2 };

export const clientes: Item[] = [
  { id: '1', titulo: 'Ana López', detalle: 'Fuerza, 3 días' },
  { id: '2', titulo: 'Carlos Ruiz', detalle: 'Sin dieta asignada' },
];

export const rutinas: Item[] = [
  { id: '1', titulo: 'Pecho y tríceps', detalle: '4 ejercicios' },
  { id: '2', titulo: 'Pierna', detalle: '6 ejercicios' },
];
