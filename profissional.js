import { Text, View } from 'react-native';
import { useClasse } from '../src/api';
import { Tela, Cartao, t } from '../src/ui';
import { cor } from '../src/tema';

export default function Profissional() {
  const { dados, origem, carregando } = useClasse('Profissional');
  return (
    <Tela titulo="Experiência profissional" subtitulo="Onde já atuei" origem={origem} carregando={carregando}>
      {dados.map((e) => (
        <Cartao key={e.objectId ?? e.cargo}>
          <Text style={t.h}>{e.cargo}</Text>
          <Text style={[t.p, { fontWeight: '600' }]}>{e.empresa}</Text>
          <Text style={t.meta}>{e.periodo}</Text>
          {(e.atividades ?? []).map((a) => (
            <View key={a} style={{ flexDirection: 'row', marginTop: 6 }}>
              <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: cor.orquidea, marginTop: 8, marginRight: 10 }} />
              <Text style={[t.p, { flex: 1, marginTop: 0 }]}>{a}</Text>
            </View>
          ))}
        </Cartao>
      ))}
    </Tela>
  );
}
