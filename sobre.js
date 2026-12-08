import { Text } from 'react-native';
import { Tela, Cartao, Chip, t } from '../src/ui';

const TECNOLOGIAS = [
  ['React Native + Expo', 'Base do app, executado no Expo Go.'],
  ['Expo Router', 'Navegação por abas, uma rota por arquivo em app/.'],
  ['Back4App (Parse REST API)', 'Back-end com as classes Perfil, Academico, Profissional e Projeto, consumidas com fetch.'],
  ['AsyncStorage', 'Guarda os projetos favoritos no aparelho.'],
  ['@expo/vector-icons', 'Ícones das abas e botões.'],
  ['react-native-safe-area-context', 'Respeita as áreas seguras do aparelho.'],
  ['Share API do React Native', 'Compartilha meus dados de contato.'],
];

export default function Sobre() {
  return (
    <Tela titulo="Sobre o app" subtitulo="Tecnologias, módulos e funcionalidade extra">
      <Text style={t.h}>Tecnologias e módulos</Text>
      {TECNOLOGIAS.map(([nome, desc]) => (
        <Cartao key={nome}>
          <Text style={t.h}>{nome}</Text>
          <Text style={t.p}>{desc}</Text>
        </Cartao>
      ))}
      <Text style={[t.h, { marginTop: 8 }]}>Funcionalidade extra</Text>
      <Cartao>
        <Chip texto="Projetos favoritos" escuro />
        <Text style={t.p}>Na aba Projetos, o coração marca os favoritos, que ficam salvos no aparelho mesmo depois de fechar o app, e um filtro mostra só os favoritos. Na Home, o botão de compartilhar envia meu contato por qualquer aplicativo.</Text>
      </Cartao>
    </Tela>
  );
}
