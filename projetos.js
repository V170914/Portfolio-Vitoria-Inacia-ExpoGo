import { useEffect, useState } from 'react';
import { Text, View, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useClasse } from '../src/api';
import { Tela, Cartao, Chip, t } from '../src/ui';
import { cor } from '../src/tema';

const CHAVE = 'projetos-favoritos';

export default function Projetos() {
  const { dados, origem, carregando } = useClasse('Projeto');
  const [favs, setFavs] = useState([]);
  const [soFavs, setSoFavs] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(CHAVE).then((v) => v && setFavs(JSON.parse(v))).catch(() => {});
  }, []);

  const alternar = (id) => {
    const novo = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    setFavs(novo);
    AsyncStorage.setItem(CHAVE, JSON.stringify(novo)).catch(() => {});
  };

  const lista = soFavs ? dados.filter((p) => favs.includes(p.objectId ?? p.titulo)) : dados;

  return (
    <Tela titulo="Projetos" subtitulo="Toque no coração para favoritar. Seus favoritos ficam salvos no aparelho." origem={origem} carregando={carregando}>
      <Pressable onPress={() => setSoFavs(!soFavs)}>
        <Chip texto={soFavs ? 'Mostrando favoritos (toque para ver todos)' : `Ver só favoritos (${favs.length})`} escuro />
      </Pressable>
      {lista.length === 0 && <Text style={t.p}>Nenhum favorito ainda. Volte à lista e toque no coração de um projeto.</Text>}
      {lista.map((p) => {
        const id = p.objectId ?? p.titulo;
        const fav = favs.includes(id);
        return (
          <Cartao key={id}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={[t.h, { flex: 1 }]}>{p.titulo}</Text>
              <Pressable onPress={() => alternar(id)} hitSlop={12}>
                <Ionicons name={fav ? 'heart' : 'heart-outline'} size={26} color={fav ? cor.ametista : cor.orquidea} />
              </Pressable>
            </View>
            <Text style={t.p}>{p.descricao}</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
              {(p.tecnologias ?? []).map((x) => <Chip key={x} texto={x} />)}
            </View>
          </Cartao>
        );
      })}
    </Tela>
  );
}
