import { Text } from 'react-native';
import { useClasse } from '../src/api';
import { Tela, Cartao, Chip, t } from '../src/ui';

export default function Academico() {
  const { dados, origem, carregando } = useClasse('Academico');
  return (
    <Tela titulo="Experiência acadêmica" subtitulo="Graduação, residência, certificações e idiomas" origem={origem} carregando={carregando}>
      {dados.map((a) => (
        <Cartao key={a.objectId ?? a.titulo}>
          <Chip texto={a.tipo} />
          <Text style={[t.h, { marginTop: 8 }]}>{a.titulo}</Text>
          {!!a.instituicao && <Text style={t.p}>{a.instituicao}</Text>}
          <Text style={t.meta}>{a.periodo}</Text>
          {!!a.detalhes && <Text style={t.p}>{a.detalhes}</Text>}
        </Cartao>
      ))}
    </Tela>
  );
}
