import fs from 'node:fs';
const dados = JSON.parse(fs.readFileSync(new URL('../src/dados.json', import.meta.url), 'utf8'));
const H = {
  'X-Parse-Application-Id': process.env.EXPO_PUBLIC_B4A_APP_ID,
  'X-Parse-REST-API-Key': process.env.EXPO_PUBLIC_B4A_REST_KEY,
  'Content-Type': 'application/json',
};
for (const [classe, itens] of Object.entries(dados)) {
  for (const [i, item] of itens.entries()) {
    const r = await fetch(`https://parseapi.back4app.com/classes/${classe}`, {
      method: 'POST', headers: H, body: JSON.stringify({ ordem: i + 1, ...item }),
    });
    console.log(classe, i + 1, r.status);
  }
}
