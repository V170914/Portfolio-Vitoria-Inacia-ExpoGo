import { View, Text, ScrollView, ActivityIndicator, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { cor } from './tema';

export function Tela({ titulo, subtitulo, origem, carregando, children }) {
  const { top } = useSafeAreaInsets();
  return (
    <ScrollView style={s.raiz} contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={[s.topo, { paddingTop: top + 24 }]}>
        <Text style={s.titulo}>{titulo}</Text>
        {!!subtitulo && <Text style={s.subtitulo}>{subtitulo}</Text>}
        <View style={s.linha}>
          {carregando ? <ActivityIndicator color={cor.orquidea} /> : null}
          {origem ? <Chip texto={origem === 'local' ? 'Dados locais' : 'Dados: ' + origem} escuro /> : null}
        </View>
      </View>
      <View style={s.corpo}>{children}</View>
    </ScrollView>
  );
}

export function Cartao({ children, estilo }) {
  return <View style={[s.cartao, estilo]}>{children}</View>;
}

export function Chip({ texto, escuro }) {
  return (
    <View style={[s.chip, escuro && { backgroundColor: cor.violeta }]}>
      <Text style={[s.chipTxt, escuro && { color: cor.branco }]}>{texto}</Text>
    </View>
  );
}

export const t = StyleSheet.create({
  h: { color: cor.violeta, fontSize: 17, fontWeight: '700' },
  p: { color: cor.tinta, fontSize: 14, lineHeight: 21, marginTop: 4 },
  meta: { color: cor.ametista, fontSize: 13, marginTop: 2 },
});

const s = StyleSheet.create({
  raiz: { flex: 1, backgroundColor: cor.nevoa },
  topo: { backgroundColor: cor.ameixa, paddingHorizontal: 24, paddingBottom: 32, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  titulo: { color: cor.branco, fontSize: 30, fontWeight: '800', letterSpacing: -0.5 },
  subtitulo: { color: cor.lilas, fontSize: 15, marginTop: 6, lineHeight: 22 },
  linha: { flexDirection: 'row', gap: 8, marginTop: 14, alignItems: 'center' },
  corpo: { padding: 20, gap: 12 },
  cartao: { backgroundColor: cor.branco, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: cor.lilas },
  chip: { backgroundColor: cor.lilas, borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12, alignSelf: 'flex-start' },
  chipTxt: { color: cor.violeta, fontSize: 12, fontWeight: '600' },
});
