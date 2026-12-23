import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { space, useTema } from '../../theme';

export type Accion = { label: string; onPress: () => void };
type Props = { visible: boolean; acciones: Accion[]; onClose: () => void };

export function ActionMenu({ visible, acciones, onClose }: Props) {
  const { t } = useTema();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable accessibilityLabel="Cerrar menú" style={styles.fondo} onPress={onClose}>
        <View style={[styles.panel, { backgroundColor: t.panel }]}>
          {acciones.map((a) => (
            <Pressable key={a.label} accessibilityRole="button" onPress={() => { onClose(); a.onPress(); }}>
              <Text style={[styles.texto, { color: t.texto }]}>{a.label}</Text>
            </Pressable>
          ))}
        </View>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)' },
  panel: { padding: space.l, paddingBottom: space.l * 2, gap: space.l },
  texto: { fontSize: 22, fontWeight: '300' },
});
