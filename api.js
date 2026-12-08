import { useEffect, useState } from 'react';
import local from './dados.json';

const ID = process.env.EXPO_PUBLIC_B4A_APP_ID ?? '';
const KEY = process.env.EXPO_PUBLIC_B4A_REST_KEY ?? '';

async function buscar(classe) {
  if (!ID || !KEY) throw new Error('Back4App não configurado');
  const r = await fetch(`https://parseapi.back4app.com/classes/${classe}?order=ordem&limit=100`, {
    headers: { 'X-Parse-Application-Id': ID, 'X-Parse-REST-API-Key': KEY },
  });
  if (!r.ok) throw new Error('Erro ' + r.status);
  return (await r.json()).results;
}

// Busca a classe no Back4App; se falhar, usa os dados locais.
export function useClasse(classe) {
  const [dados, setDados] = useState(local[classe]);
  const [origem, setOrigem] = useState('local');
  const [carregando, setCarregando] = useState(true);
  useEffect(() => {
    let vivo = true;
    buscar(classe)
      .then((r) => { if (vivo && r.length) { setDados(r); setOrigem('Back4App'); } })
      .catch(() => {})
      .finally(() => vivo && setCarregando(false));
    return () => { vivo = false; };
  }, [classe]);
  return { dados, origem, carregando };
}
