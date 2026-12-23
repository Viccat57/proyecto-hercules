import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { useTema } from '../../theme';

type Props = {
  etiqueta: string;
  onPress: () => void;
  icono?: keyof typeof Ionicons.glyphMap;
  inicial?: string;
  size?: number;
};

export function CircleButton({ etiqueta, onPress, icono, inicial, size = 44 }: Props) {
  const { t } = useTema();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      onPress={onPress}
      style={({ pressed }) => [
        styles.boton,
        { width: size, height: size, borderRadius: size / 2, borderColor: t.linea },
        pressed && { opacity: 0.6 },
      ]}
    >
      {icono ? (
        <Ionicons name={icono} size={20} color={t.texto} />
      ) : (
        <Text style={[styles.inicial, { color: t.texto }]}>{inicial}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: { borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  inicial: { fontSize: 22, fontWeight: '700' },
});
