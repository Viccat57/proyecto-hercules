import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, space, useTema } from '../../theme';

type Props<T extends string> = { tabs: readonly T[]; activa: T; onChange: (tab: T) => void };

export function PivotTabs<T extends string>({ tabs, activa, onChange }: Props<T>) {
  const { t } = useTema();
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[styles.barra, { borderBottomColor: t.linea }]}
      contentContainerStyle={styles.fila}
    >
      {tabs.map((tab) => (
        <Pressable key={tab} accessibilityRole="tab" accessibilityState={{ selected: tab === activa }} onPress={() => onChange(tab)}>
          <Text style={[styles.tab, { color: tab === activa ? t.texto : colors.gris }]}>{tab}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  barra: { flexGrow: 0, borderBottomWidth: 1 },
  fila: { paddingHorizontal: space.l, paddingBottom: space.s, gap: space.l },
  tab: { fontSize: 36, fontWeight: '300' },
});
