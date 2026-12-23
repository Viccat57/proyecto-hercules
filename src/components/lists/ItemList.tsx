import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, space, useTema } from '../../theme';

export type Item = { id: string; titulo: string; detalle?: string };
type Props = { items: Item[]; onSelect: (item: Item) => void; vacio: string };

export function ItemList({ items, onSelect, vacio }: Props) {
  const { t } = useTema();
  if (items.length === 0) return <Text style={styles.detalle}>{vacio}</Text>;
  return (
    <View>
      {items.map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          style={[styles.fila, { borderBottomColor: t.linea }]}
          onPress={() => onSelect(item)}
        >
          <Text style={[styles.titulo, { color: t.texto }]}>{item.titulo}</Text>
          {item.detalle && <Text style={styles.detalle}>{item.detalle}</Text>}
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { paddingVertical: space.m, borderBottomWidth: 1 },
  titulo: { fontSize: 20, fontWeight: '300' },
  detalle: { color: colors.gris },
});
