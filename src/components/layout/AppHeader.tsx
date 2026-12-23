import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { space, useTema } from '../../theme';
import { CircleButton } from '../buttons/CircleButton';

type Props = { inicial: string; onMenu: () => void; onPerfil: () => void; onMas: () => void };

export function AppHeader({ inicial, onMenu, onPerfil, onMas }: Props) {
  const { t } = useTema();
  return (
    <View style={styles.header}>
      <View style={styles.botones}>
        <CircleButton etiqueta="Menú" icono="menu" onPress={onMenu} />
        <CircleButton etiqueta="Perfil" inicial={inicial} size={64} onPress={onPerfil} />
        <CircleButton etiqueta="Más opciones" icono="ellipsis-horizontal" onPress={onMas} />
      </View>
      <View style={styles.marca}>
        <Ionicons name="trending-up" size={22} color={t.texto} />
        <Text style={[styles.nombre, { color: t.texto }]}>RIV TRAINER</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: space.m, gap: space.s },
  botones: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  marca: { flexDirection: 'row', alignItems: 'center', gap: space.s },
  nombre: { fontWeight: '700', letterSpacing: 2 },
});
