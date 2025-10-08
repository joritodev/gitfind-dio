# 🔍 GitFind - GitHub User Finder

Um aplicativo React moderno e minimalista para buscar e visualizar perfis de usuários do GitHub, desenvolvido como parte do curso **React Developer** da [Digital Innovation One (DIO)](https://www.dio.me/).

![GitFind Preview](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Conceitos Abordados](#-conceitos-abordados)
- [Instalação e Execução](#-instalação-e-execução)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Design System](#-design-system)
- [API Utilizada](#-api-utilizada)
- [Contribuição](#-contribuição)

## 🎯 Sobre o Projeto

O **GitFind** é uma aplicação web desenvolvida em React que permite aos usuários buscar perfis do GitHub e visualizar informações detalhadas, incluindo dados do perfil e repositórios. O projeto foi criado como exercício prático do curso de React Developer da DIO, focando em conceitos fundamentais do React e boas práticas de desenvolvimento.

### 🎨 Características do Design

- **Design Minimalista**: Interface limpa e moderna
- **Glassmorphism**: Efeitos de vidro com backdrop-filter
- **Responsivo**: Adaptável a diferentes tamanhos de tela
- **Micro-interações**: Hover effects e transições suaves
- **Dark Theme**: Tema escuro com gradientes elegantes

## ✨ Funcionalidades

### 🔍 Busca de Usuários
- Campo de busca intuitivo para username do GitHub
- Validação em tempo real
- Feedback visual durante o carregamento

### 👤 Visualização de Perfil
- **Avatar**: Foto de perfil do usuário
- **Nome**: Nome completo do usuário
- **Username**: Link clicável para o perfil no GitHub
- **Bio**: Descrição do usuário
- **Informações**: Dados básicos do perfil

### 📚 Listagem de Repositórios
- **Título**: Nome do repositório
- **Descrição**: Descrição do projeto (quando disponível)
- **Cards Interativos**: Hover effects e transições suaves
- **Layout Responsivo**: Adaptável a diferentes telas

## 🛠 Tecnologias Utilizadas

### Frontend
- **React 18.2.0** - Biblioteca principal
- **JavaScript ES6+** - Linguagem de programação
- **CSS3** - Estilização avançada
- **HTML5** - Estrutura semântica

### APIs
- **GitHub API v4** - Busca de dados de usuários e repositórios

### Ferramentas de Desenvolvimento
- **Create React App** - Boilerplate inicial
- **npm** - Gerenciador de pacotes
- **Git** - Controle de versão

## 📚 Conceitos Abordados

### React Fundamentals
- **Componentes Funcionais**: Estrutura moderna do React
- **Hooks**: `useState` para gerenciamento de estado
- **Props**: Comunicação entre componentes
- **Event Handling**: Manipulação de eventos
- **Conditional Rendering**: Renderização condicional

### Estado e Ciclo de Vida
- **Estado Local**: Gerenciamento com `useState`
- **Estado de Loading**: Controle de estados assíncronos
- **Estado de Erro**: Tratamento de erros da API

### Integração com APIs
- **Fetch API**: Requisições HTTP assíncronas
- **Async/Await**: Sintaxe moderna para promises
- **Error Handling**: Tratamento de erros de API
- **Loading States**: Feedback visual durante carregamento

### CSS e Design
- **CSS Variables**: Sistema de design consistente
- **Flexbox**: Layout responsivo
- **Grid**: Organização de elementos
- **Media Queries**: Design responsivo
- **Transitions**: Animações suaves
- **Backdrop Filter**: Efeitos de vidro

### Boas Práticas
- **Componentização**: Separação de responsabilidades
- **Reutilização**: Componentes reutilizáveis
- **Clean Code**: Código limpo e legível
- **Responsive Design**: Mobile-first approach

## 🚀 Instalação e Execução

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn
- Git

### Passos para Execução

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/gitfind.git
cd gitfind
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto**
```bash
npm start
```

4. **Acesse no navegador**
```
http://localhost:3000
```

## 📁 Estrutura do Projeto

```
gitfind/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── background.png
│   ├── components/
│   │   ├── Header/
│   │   │   ├── index.js
│   │   │   └── styles.css
│   │   ├── Input/
│   │   └── ItemList/
│   │       ├── index.jsx
│   │       └── styles.css
│   ├── pages/
│   │   └── Home/
│   │       ├── index.js
│   │       └── styles.css
│   ├── styles.css
│   └── index.js
├── package.json
└── README.md
```

## 🎨 Design System

### Cores
- **Primary**: `#6366f1` (Azul)
- **Primary Hover**: `#8b5cf6` (Roxo)
- **Background**: Gradiente escuro
- **Text**: Branco com opacidades variadas

### Tipografia
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700
- **Hierarchy**: Títulos, subtítulos e corpo

### Espaçamento
- **Sistema de 8px**: 0.25rem, 0.5rem, 1rem, 1.5rem, 2rem, 3rem
- **Consistência**: Uso de variáveis CSS

### Componentes
- **Cards**: Glassmorphism com bordas arredondadas
- **Buttons**: Gradientes e hover effects
- **Inputs**: Focus states e validação visual

## 🔗 API Utilizada

### GitHub API
- **Endpoint**: `https://api.github.com/users/{username}`
- **Método**: GET
- **Dados**: Informações do perfil do usuário
- **Rate Limit**: 60 requests/hour (sem autenticação)

### Exemplo de Uso
```javascript
const userData = await fetch(`https://api.github.com/users/${username}`);
const user = await userData.json();
```

## 🎓 Aprendizados do Curso

### React Developer - DIO
Este projeto foi desenvolvido como parte do curso **React Developer** da Digital Innovation One, abordando:

1. **Fundamentos do React**
   - Componentes e JSX
   - Props e State
   - Event Handling

2. **Hooks Modernos**
   - useState para estado local
   - useEffect para efeitos colaterais
   - Custom hooks

3. **Integração com APIs**
   - Fetch API
   - Async/Await
   - Error Handling

4. **CSS e Styling**
   - CSS Modules
   - Responsive Design
   - Modern CSS Features

5. **Boas Práticas**
   - Componentização
   - Clean Code
   - Performance

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Seu Nome**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu LinkedIn](https://linkedin.com/in/seu-perfil)

## 🙏 Agradecimentos

- [Digital Innovation One (DIO)](https://www.dio.me/) - Plataforma de ensino
- [GitHub](https://github.com) - API e hospedagem
- Comunidade React - Suporte e recursos

---

<div align="center">
  <p>Desenvolvido com ❤️ durante o curso React Developer da DIO</p>
  <p>⭐ Se este projeto te ajudou, considere dar uma estrela!</p>
</div>