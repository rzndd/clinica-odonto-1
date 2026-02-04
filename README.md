# Clínica Odontológica - OdontoSmile

Um site moderno e responsivo para clínica odontológica, desenvolvido com Node.js, Express e EJS para componentização.

## 🦷 Funcionalidades

- **Página Inicial** - Apresentação da clínica com destaques dos serviços
- **Serviços** - Lista completa de tratamentos oferecidos
- **Sobre Nós** - História da clínica, missão, visão, valores e equipe
- **Contato** - Formulário de contato com informações da clínica
- **Agendamento** - Sistema de agendamento de consultas online

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **EJS** - Template engine para componentização
- **CSS3** - Estilos com variáveis CSS e design responsivo

## 📁 Estrutura do Projeto

```
clinica/
├── src/
│   ├── app.js                 # Arquivo principal do servidor
│   ├── routes/
│   │   └── index.js           # Rotas da aplicação
│   ├── views/
│   │   ├── components/        # Componentes reutilizáveis
│   │   │   ├── header.ejs
│   │   │   ├── footer.ejs
│   │   │   ├── hero.ejs
│   │   │   ├── service-card.ejs
│   │   │   └── team-card.ejs
│   │   ├── partials/          # Partes do layout
│   │   │   ├── head.ejs
│   │   │   └── footer.ejs
│   │   └── pages/             # Páginas da aplicação
│   │       ├── home.ejs
│   │       ├── servicos.ejs
│   │       ├── sobre.ejs
│   │       ├── contato.ejs
│   │       └── agendamento.ejs
│   └── public/                # Arquivos estáticos
│       ├── css/
│       │   ├── styles.css
│       │   └── components.css
│       └── js/
│           └── main.js
├── package.json
└── README.md
```

## 🛠️ Como Executar

### Pré-requisitos

- Node.js 16+ instalado
- npm ou yarn

### Instalação

1. Instale as dependências:
```bash
npm install
```

2. Inicie o servidor:
```bash
npm start
```

3. Ou em modo desenvolvimento (com hot reload):
```bash
npm run dev
```

4. Acesse no navegador:
```
http://localhost:3000
```

## 📄 Rotas Disponíveis

| Rota | Método | Descrição |
|------|--------|-----------|
| `/` | GET | Página inicial |
| `/servicos` | GET | Lista de serviços |
| `/sobre` | GET | Sobre a clínica |
| `/contato` | GET | Página de contato |
| `/contato` | POST | Enviar mensagem |
| `/agendamento` | GET | Formulário de agendamento |
| `/agendamento` | POST | Confirmar agendamento |

## 🎨 Personalização

### Dados da Clínica

Edite o arquivo `src/routes/index.js` para alterar:
- Nome da clínica
- Telefone
- E-mail
- Endereço
- Lista de serviços
- Equipe médica

### Estilos

As cores e estilos podem ser personalizados editando as variáveis CSS em `src/public/css/styles.css`:

```css
:root {
    --primary-color: #0ea5e9;
    --secondary-color: #14b8a6;
    --accent-color: #f59e0b;
    /* ... outras variáveis */
}
```

## 📝 Próximos Passos

- [ ] Adicionar banco de dados para armazenar agendamentos
- [ ] Implementar envio de e-mails
- [ ] Integrar com WhatsApp Business API
- [ ] Adicionar área administrativa
- [ ] Substituir placeholders por imagens reais

## 📄 Licença

Este projeto está sob a licença ISC.
