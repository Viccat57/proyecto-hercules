import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '../../components/layout/AppHeader';
import { ItemList, type Item } from '../../components/lists/ItemList';
import { ActionMenu } from '../../components/menus/ActionMenu';
import { PivotTabs } from '../../components/menus/PivotTabs';
import { space, useTema } from '../../theme';
import { clientes, rutinas } from './data';
import { InicioSection } from './sections/InicioSection';

const tabs = ['inicio', 'clientes', 'rutinas', 'nutrición'] as const;
type Tab = (typeof tabs)[number];
const abrir = (item: Item) => Alert.alert(item.titulo, item.detalle);
const pronto = () => Alert.alert('Próximamente');

export function CoachHome() {
  const [tab, setTab] = useState<Tab>('inicio');
  const [menu, setMenu] = useState(false);
  const { t, modo, alternar } = useTema();

  return (
    <SafeAreaView style={[styles.pantalla, { backgroundColor: t.fondo }]}>
      <AppHeader inicial="C" onMenu={() => setMenu(true)} onPerfil={pronto} onMas={() => setMenu(true)} />
      <View>
        <PivotTabs tabs={tabs} activa={tab} onChange={setTab} />
      </View>
      <ScrollView contentContainerStyle={styles.contenido}>
        {tab === 'inicio' && <InicioSection irA={setTab} />}
        {tab === 'clientes' && <ItemList items={clientes} onSelect={abrir} vacio="Aún no tienes clientes" />}
        {tab === 'rutinas' && <ItemList items={rutinas} onSelect={abrir} vacio="Aún no tienes rutinas" />}
        {tab === 'nutrición' && <Text style={[styles.h1, { color: t.texto }]}>Aquí va lo de nutrición</Text>}
      </ScrollView>
      <ActionMenu
        visible={menu}
        onClose={() => setMenu(false)}
        acciones={[
          { label: `tema: ${modo}`, onPress: alternar },
          { label: 'ajustes', onPress: pronto },
          { label: 'cerrar sesión', onPress: pronto },
        ]}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: { flex: 1 },
  contenido: { padding: space.m },
  h1: { fontSize: 32, fontWeight: '700' },
});
