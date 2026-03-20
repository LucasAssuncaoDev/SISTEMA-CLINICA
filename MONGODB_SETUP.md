# Configuração do MongoDB para o Sistema de Atendimento Inteligente

Este documento descreve como configurar o MongoDB para usar com o projeto.

## 📋 Opções de Instalação

### Opção 1: MongoDB Local (Recomendado para Desenvolvimento)

**1.1 - Windows**
- Acesse https://www.mongodb.com/try/download/community
- Baixe o instalador MSI
- Execute o instalador e siga as instruções
- O MongoDB será instalado como serviço Windows

**1.2 - macOS**
```bash
# Usando Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**1.3 - Linux (Ubuntu/Debian)**
```bash
# Adicione o repositório
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Instale o MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Inicie o serviço
sudo systemctl start mongod
```

### Opção 2: MongoDB Atlas (Cloud - Recomendado para Produção)

**2.1 - Criar Conta**
- Acesse https://www.mongodb.com/cloud/atlas
- Clique em "Sign Up"
- Preencha o formulário e confirme seu email

**2.2 - Criar Cluster**
- Clique em "Create a Deployment"
- Escolha "M0 Sandbox" (gratuito)
- Selecione a região mais próxima
- Clique em "Create Deployment"

**2.3 - Obter Connection String**
- Clique em "Connect"
- Escolha "Drivers"
- Copie a connection string
- Substitua `<password>` pela sua senha

### Opção 3: Docker

```bash
# Instale Docker em https://www.docker.com/products/docker-desktop

# Execute o MongoDB em container
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Para parar o container
docker stop mongodb

# Para remover o container
docker rm mongodb
```

## 🔧 Configuração do Projeto

### 1. Criar arquivo `.env.local`

Na raiz do projeto, crie um arquivo `.env.local` com:

**Para MongoDB Local:**
```env
MONGODB_URI=mongodb://localhost:27017/clinic_db
JWT_SECRET=sua_chave_secreta_super_segura_123
VITE_APP_WEATHER_API_KEY=sua_chave_openweathermap_aqui
```

**Para MongoDB Atlas:**
```env
MONGODB_URI=mongodb+srv://seu_usuario:sua_senha@seu_cluster.mongodb.net/clinic_db?retryWrites=true&w=majority
JWT_SECRET=sua_chave_secreta_super_segura_123
VITE_APP_WEATHER_API_KEY=sua_chave_openweathermap_aqui
```

### 2. Instalar Dependências

```bash
pnpm install
```

### 3. Iniciar o Projeto

```bash
pnpm dev
```

## 📊 Ferramentas Recomendadas

### MongoDB Compass (GUI para MongoDB)
- Download: https://www.mongodb.com/products/compass
- Interface gráfica para gerenciar banco de dados
- Visualizar coleções e documentos

### MongoDB Shell
```bash
# Conectar ao MongoDB local
mongosh

# Conectar ao MongoDB Atlas
mongosh "mongodb+srv://seu_usuario:sua_senha@seu_cluster.mongodb.net/clinic_db"

# Comandos úteis
show databases
use clinic_db
show collections
db.users.find()
```

## 🧪 Verificar Conexão

Após iniciar o projeto, verifique se a conexão está funcionando:

1. Abra o navegador em `http://localhost:3000`
2. Faça login na aplicação
3. Crie um novo agendamento
4. Verifique se os dados aparecem no MongoDB Compass

## 🔐 Segurança

**Importante para Produção:**
- Nunca commite o arquivo `.env.local` no Git
- Use senhas fortes para o MongoDB Atlas
- Configure firewall rules no MongoDB Atlas
- Use variáveis de ambiente em produção

## 📝 Estrutura das Coleções

O projeto cria automaticamente as seguintes coleções:

- **users** - Usuários do sistema
- **clinics** - Clínicas cadastradas
- **doctors** - Médicos e especialistas
- **appointments** - Agendamentos de consultas
- **weatheralerts** - Alertas de clima
- **workinghours** - Horários de trabalho dos médicos

## 🆘 Troubleshooting

**Erro: "Connection refused"**
- Verifique se o MongoDB está rodando
- Verifique a URI de conexão no `.env.local`

**Erro: "Authentication failed"**
- Verifique usuário e senha no MongoDB Atlas
- Verifique se o IP está na whitelist do Atlas

**Erro: "ECONNREFUSED 127.0.0.1:27017"**
- MongoDB não está rodando localmente
- Inicie o serviço: `brew services start mongodb-community` (macOS) ou `sudo systemctl start mongod` (Linux)

## 📚 Recursos Adicionais

- [Documentação MongoDB](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [MongoDB University](https://university.mongodb.com/)
