import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { space } from '../../theme';

export function TileGrid({ children }: { children: ReactNode }) {
  return <View style={styles.grid}>{children}</View>;
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: space.xs },
});
