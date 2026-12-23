import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, space, useTema } from '../../theme';

const variantes = {
  negro: { fondo: colors.negro, texto: colors.blanco },
  claro: { fondo: colors.claro, texto: colors.negro },
  medio: { fondo: colors.medio, texto: colors.negro },
  oscuro: { fondo: colors.oscuro, texto: colors.negro },
};

type Props = {
  titulo: string;
  icono: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  variante?: keyof typeof variantes | 'borde';
  valor?: number;
  aviso?: string;
  ancho?: boolean;
};

export function Tile({ titulo, icono, onPress, variante = 'negro', valor, aviso, ancho }: Props) {
  const { t } = useTema();
  const v = variante === 'borde' ? { fondo: t.fondo, texto: t.texto } : variantes[variante];
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.tile,
        { backgroundColor: v.fondo, width: ancho ? '100%' : '48.8%' },
        variante === 'borde' && { borderWidth: 2, borderColor: t.texto },
        pressed && { opacity: 0.7 },
      ]}
    >
      <View style={styles.centro}>
        <Ionicons name={icono} size={40} color={v.texto} />
        {valor !== undefined && <Text style={[styles.valor, { color: v.texto }]}>{valor}</Text>}
        <Text style={{ color: v.texto, fontSize: 16 }}>{titulo}</Text>
      </View>
      {aviso && <Text style={styles.aviso}>{aviso}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: { minHeight: 160 },
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.s },
  valor: { fontSize: 42, fontWeight: '200' },
  aviso: { backgroundColor: colors.blanco, color: colors.negro, textAlign: 'center', fontSize: 12, fontWeight: '600', padding: 3 },
});
