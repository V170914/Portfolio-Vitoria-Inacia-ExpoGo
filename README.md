# Currículo App

App de currículo/portfólio feito com React Native + Expo Router, com dados vindos do Back4App.

## Rodando
1. `npm install` e depois `npx expo install --fix` (alinha as versões ao Expo Go).
2. Copie `.env.example` para `.env` e preencha com as chaves do Back4App (Application ID e REST API Key).
3. `npm run seed` envia os dados de `src/dados.json` para o Back4App (classes Perfil, Academico, Profissional, Projeto).
4. No Back4App, deixe as quatro classes com leitura pública (Class Level Permissions).
5. `npx expo start` e abra no Expo Go.

Sem as chaves, o app usa os dados locais de `src/dados.json` e avisa isso na tela inicial.
