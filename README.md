# 📅 Planner Influencer

Aplicativo mobile desenvolvido para auxiliar **criadores de conteúdo e influenciadores** no gerenciamento de tarefas, planejamento de conteúdos e organização de prazos.

O app permite criar, visualizar e gerenciar tarefas relacionadas à produção de conteúdo (posts, reels, vídeos, campanhas etc.), com suporte a **modo claro/escuro** e armazenamento local.

---

## 🚀 Tecnologias Utilizadas

- React Native
- Expo
- Expo Router
- TypeScript (TSX)
- AsyncStorage (armazenamento local)

---

## ✨ Funcionalidades

- ✅ Splash screen com logo do aplicativo
- 🌗 Alternância entre modo claro e escuro (persistente)
- 📝 Criação de tarefas
- 📅 Definição de prazo
- 🎥 Organização por tipo de conteúdo
- 💾 Armazenamento local com AsyncStorage
- 📱 Interface simples e intuitiva

---

## 📂 Estrutura do Projeto

planner-influencer/
├── app/
│ ├── index.tsx → Splash
│ ├── home.tsx → Tela principal
│ ├── create-task.tsx → Criar tarefa
│ ├── options.tsx → Opções
│ └── _layout.tsx → Layout global
│
├── assets/
│ └── logo.png → Logo do app
│
├── src/
│ ├── contexts/
│ │ └── ThemeContext.tsx
│ ├── services/
│ │ └── storage.ts
│ └── types/
│ └── Task.ts
│
└── README.md


---

## ⚙️ Instalação e Execução

### 1️⃣ Clone o projeto

```bash
git clone <url-do-repositorio>

### 2️⃣ Instale as dependências

npm install

### 3️⃣ Inicie o projeto

npx expo start


### 🎨 Tema do Aplicativo

Primeira execução inicia em modo claro

Tema escolhido é salvo localmente

Próximas aberturas usam o último tema selecionado


### 💾 Armazenamento de Dados

Os dados são armazenados localmente usando:

AsyncStorage

Persistência offline

Nenhuma dependência de servidor

### 👨‍💻 Desenvolvedor

Hellon Pereira Alves
Desenvolvedor Mobile e Web

### 📌 Status do Projeto

🚧 Em desenvolvimento

### 📜 Licença

Este projeto é para fins educacionais e experimentais.