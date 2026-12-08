import { Text, Pressable, Linking, Share, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useClasse } from '../src/api';
import { Tela, Cartao, t } from '../src/ui';
import { cor } from '../src/tema';

export default function Home() {
  const { dados, origem, carregando } = useClasse('Perfil');
  const p = dados[0];
  const abrir = (url) => Linking.openURL(url).catch(() => {});
  const compartilhar = () =>
    Share.share({ message: `${p.nome} — ${p.cargo}\n${p.email}\n${p.linkedin}` });

  const contatos = [
    ['mail', p.email, 'mailto:' + p.email],
    ['call', p.telefone, 'tel:' + p.telefone.replace(/[^+\d]/g, '')],
    ['logo-linkedin', 'LinkedIn', p.linkedin],
  ];

  return (
    <Tela titulo={p.nome} subtitulo={p.cargo} origem={origem} carregando={carregando}>
      <Cartao>
        <Text style={t.h}>Sobre mim</Text>
        <Text style={t.p}>{p.resumo}</Text>
      </Cartao>
      {contatos.map(([icone, texto, url]) => (
        <Pressable key={texto} onPress={() => abrir(url)}>
          <Cartao estilo={s.contato}>
            <Ionicons name={icone} size={22} color={cor.ametista} />
            <Text style={s.contatoTxt}>{texto}</Text>
          </Cartao>
        </Pressable>
      ))}
      <Pressable style={s.botao} onPress={compartilhar}>
        <Ionicons name="share-social" size={20} color={cor.branco} />
        <Text style={s.botaoTxt}>Compartilhar meu currículo</Text>
      </Pressable>
    </Tela>
  );
}

const s = StyleSheet.create({
  contato: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  contatoTxt: { color: cor.tinta, fontSize: 15, flex: 1 },
  botao: { backgroundColor: cor.ametista, borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'center', gap: 8 },
  botaoTxt: { color: cor.branco, fontWeight: '700', fontSize: 15 },
});
