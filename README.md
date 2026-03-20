# Sistema de Atendimento Inteligente para Clínicas Médicas

Um sistema web completo e elegante para gerenciamento de agendamentos de consultas médicas, desenvolvido com tecnologias modernas e boas práticas de segurança.

## 🎯 Funcionalidades Principais

### Autenticação e Segurança
- **Autenticação JWT segura** com proteção de rotas e middleware
- **Suporte a múltiplos papéis** de usuário: Paciente, Secretário e Administrador
- **Controle de acesso baseado em papéis (RBAC)** para operações sensíveis
- **Criptografia de dados** e proteção contra vulnerabilidades comuns

### Gerenciamento de Agendamentos
- **Agendamento intuitivo** de consultas com verificação de disponibilidade
- **Visualização de horários disponíveis** dos médicos
- **Cancelamento de consultas** com confirmação
- **Histórico completo** de agendamentos do usuário
- **Status de consultas**: Agendado, Confirmado, Concluído, Cancelado

### Integração com APIs Externas
- **ViaCEP** para preenchimento automático de endereço pelo CEP
- **OpenWeatherMap** para previsão de clima e alertas de chuva
- **Alertas inteligentes** sobre condições climáticas adversas no dia da consulta
- **Geolocalização** para busca de coordenadas de endereços

### Painel Administrativo
- **Dashboard com estatísticas** de consultas e médicos
- **Gerenciamento de médicos** e suas especialidades
- **Gerenciamento de clínicas** e unidades
- **Visualização de agendamentos** por período
- **Atualização de status** de consultas

### Interface Elegante
- **Design responsivo** e moderno com Tailwind CSS
- **Componentes reutilizáveis** com shadcn/ui
- **Navegação intuitiva** e fácil de usar
- **Feedback visual** com notificações e alertas
- **Temas personalizáveis** (claro/escuro)

## 🛠️ Stack Tecnológico

### Frontend
- **React 19** - Biblioteca UI moderna
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Estilização utilitária
- **shadcn/ui** - Componentes acessíveis
- **tRPC** - RPC type-safe end-to-end
- **React Query** - Gerenciamento de estado assíncrono
- **Wouter** - Roteamento leve

### Backend
- **Node.js** - Runtime JavaScript
- **Express 4** - Framework web
- **tRPC** - RPC type-safe
- **Mongoose** - ODM para MongoDB
- **MongoDB** - Banco de dados NoSQL

### Ferramentas e Dependências
- **Vite** - Build tool rápido
- **Vitest** - Framework de testes
- **Zod** - Validação de schemas
- **Axios** - Cliente HTTP
- **Sonner** - Notificações toast

## 📋 Estrutura do Projeto

```
clinic-appointment-system/
├── client/                          # Frontend (React)
│   ├── src/
│   │   ├── pages/                  # Páginas da aplicação
│   │   │   ├── Home.tsx            # Página inicial
│   │   │   ├── BookAppointment.tsx # Agendamento de consultas
│   │   │   ├── MyAppointments.tsx  # Minhas consultas
│   │   │   ├── Dashboard.tsx       # Painel administrativo
│   │   │   └── NotFound.tsx        # Página 404
│   │   ├── components/             # Componentes reutilizáveis
│   │   ├── lib/                    # Utilitários e configurações
│   │   ├── App.tsx                 # Componente raiz
│   │   └── main.tsx                # Ponto de entrada
│   └── public/                     # Arquivos estáticos
├── server/                          # Backend Node.js
│   ├── routers.ts                  # Definição de rotas tRPC
│   ├── db.ts                       # Helpers de banco de dados
│   ├── models/                     # Modelos Mongoose
│   ├── services/
│   │   └── externalApis.ts        # Integração com APIs externas
│   ├── _core/                      # Código core do framework
│   ├── *.test.ts                   # Testes unitários
│   └── index.ts                    # Ponto de entrada
├── shared/                          # Código compartilhado
├── package.json                     # Dependências
├── README.md                        # Este arquivo
└── MONGODB_SETUP.md                 # Guia de configuração do MongoDB
```

## 🚀 Como Começar

### Pré-requisitos
- Node.js 18+
- pnpm (recomendado) ou npm
- MongoDB (local ou MongoDB Atlas)

### Instalação

1. **Clone o repositório**
```bash
git clone <repository-url>
cd clinic-appointment-system
```

2. **Instale as dependências**
```bash
pnpm install
```

3. **Configure o MongoDB**
   - Leia o arquivo `MONGODB_SETUP.md` para instruções detalhadas
   - Instale MongoDB localmente ou use MongoDB Atlas
   - Obtenha a URI de conexão

4. **Configure as variáveis de ambiente**
```bash
# Crie um arquivo .env.local com as seguintes variáveis:
MONGODB_URI=mongodb://localhost:27017/clinic_db
JWT_SECRET=sua_chave_secreta_jwt
VITE_APP_WEATHER_API_KEY=sua_chave_openweathermap
```

5. **Inicie o servidor de desenvolvimento**
```bash
pnpm dev
```

A aplicação estará disponível em `http://localhost:3000`

## 📚 Documentação da API

### Autenticação
Todos os endpoints protegidos requerem um token JWT válido no header `Authorization`.

```bash
Authorization: Bearer <token>
```

### Endpoints Principais

#### Agendamentos
- `GET /api/trpc/appointments.list` - Listar agendamentos do usuário
- `POST /api/trpc/appointments.create` - Criar novo agendamento
- `PUT /api/trpc/appointments.updateStatus` - Atualizar status (admin)
- `DELETE /api/trpc/appointments.cancel` - Cancelar agendamento

#### Médicos
- `GET /api/trpc/doctors.list` - Listar médicos
- `GET /api/trpc/doctors.getById` - Obter detalhes do médico
- `GET /api/trpc/doctors.getWorkingHours` - Obter horários de trabalho

#### Clínicas
- `GET /api/trpc/clinics.list` - Listar clínicas
- `GET /api/trpc/clinics.getById` - Obter detalhes da clínica

#### APIs Externas
- `GET /api/trpc/externalApis.getAddressByCEP` - Buscar endereço por CEP
- `GET /api/trpc/externalApis.checkRainAlert` - Verificar alerta de chuva
- `GET /api/trpc/externalApis.getWeatherForecast` - Obter previsão de clima

## 🧪 Testes

Execute os testes com:

```bash
pnpm test
```

Os testes cobrem:
- Autenticação e autorização
- Gerenciamento de agendamentos
- Integração com APIs externas
- Validação de dados

## 🔒 Segurança

A aplicação implementa várias camadas de segurança:

- **Autenticação JWT** com tokens com expiração
- **Middleware de proteção** de rotas
- **Validação de entrada** com Zod
- **Proteção CSRF** e XSS
- **Controle de acesso baseado em papéis**
- **Criptografia de dados** sensíveis
- **Rate limiting** em endpoints críticos

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## 🎨 Temas e Customização

A aplicação suporta temas claro e escuro. As cores e estilos podem ser customizados em `client/src/index.css`.

## 📦 Deploy

### Opção 1: Manus Hosting (Recomendado)
A aplicação está pronta para deploy no Manus com suporte a:
- Domínio customizado
- SSL automático
- Escalabilidade automática
- Backup automático

### Opção 2: Servidor Próprio
Para fazer deploy em seu próprio servidor:

1. **Build da aplicação**
```bash
pnpm build
```

2. **Inicie o servidor**
```bash
pnpm start
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Por favor:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo LICENSE para detalhes.

## 📞 Suporte

Para suporte, abra uma issue no repositório ou entre em contato através do email: support@mediagenda.com

## 🙏 Agradecimentos

- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [tRPC](https://trpc.io)
- [Mongoose](https://mongoosejs.com)
- [MongoDB](https://www.mongodb.com)
- [OpenWeatherMap](https://openweathermap.org)
- [ViaCEP](https://viacep.com.br)

## 📊 Roadmap

### v1.1 (Próximo)
- [ ] Integração com Stripe para pagamentos
- [ ] Notificações por email
- [ ] SMS de confirmação de agendamento
- [ ] Relatórios avançados

### v1.2
- [ ] App mobile (React Native)
- [ ] Integração com Google Calendar
- [ ] Videochamada integrada
- [ ] Prescrições digitais

### v2.0
- [ ] IA para recomendação de horários
- [ ] Análise preditiva de no-shows
- [ ] Portal do paciente expandido
- [ ] Integração com sistemas de faturamento

---

**Desenvolvido com ❤️ para clínicas médicas modernas**

Versão: 1.0.0 (MongoDB Edition)  
Última atualização: Março de 2026
