import { Alert } from 'react-native';
import { Tile } from '../../../components/tiles/Tile';
import { TileGrid } from '../../../components/tiles/TileGrid';
import { resumen } from '../data';

type Props = { irA: (tab: 'clientes' | 'rutinas') => void };
const pronto = () => Alert.alert('Próximamente');

export function InicioSection({ irA }: Props) {
  return (
    <TileGrid>
      <Tile ancho titulo="crear con ia" icono="sparkles" onPress={pronto} />
      <Tile titulo="clientes" icono="happy" variante="claro" valor={resumen.clientes} onPress={() => irA('clientes')} />
      <Tile titulo="rutinas" icono="barbell" variante="medio" valor={resumen.rutinas} onPress={() => irA('rutinas')} />
      <Tile titulo="dietas" icono="nutrition" variante="oscuro" valor={resumen.dietas}
        aviso={resumen.sinDieta > 0 ? `${resumen.sinDieta} sin dieta` : undefined} onPress={pronto} />
      <Tile titulo="ligas" icono="triangle" variante="borde" onPress={pronto} />
    </TileGrid>
  );
}
