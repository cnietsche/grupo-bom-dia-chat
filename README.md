# Grupo Bom Dia Chat

Chat simples em tempo real com React, Spring Boot e H2.

## Funcionalidades

- Painel central para informar o nome e entrar no chat
- Sala única compartilhada por todos os participantes
- Cor determinística por nome de usuário para facilitar a leitura
- Mensagens persistidas no banco H2
- Atualização em tempo real via WebSocket (STOMP)

## Pré-requisitos

- Java 21+
- Node.js 20+
- Maven 3.9+
- Docker e Docker Compose (para execução em container)

## Executar com Docker (porta 8080)

```bash
docker compose up --build
```

Acesse: http://localhost:8080

## Desenvolvimento local

### Backend

```bash
cd backend
mvn spring-boot:run
```

O backend sobe na porta **8080** e persiste o H2 em `./data/chatdb`.

### Frontend

Em outro terminal:

```bash
cd frontend
npm install
npm run dev
```

O Vite sobe na porta **5173** com proxy para o backend (`/api` e `/ws`).

Acesse: http://localhost:5173

## API

| Método | Endpoint        | Descrição                    |
|--------|-----------------|------------------------------|
| GET    | `/api/messages` | Lista o histórico de mensagens |
| POST   | `/api/messages` | Envia uma nova mensagem      |

Corpo do POST:

```json
{
  "userName": "Maria",
  "message": "Bom dia!"
}
```

## WebSocket

- Endpoint STOMP: `/ws/chat` (SockJS)
- Tópico de mensagens: `/topic/messages`

## Banco de dados

Tabela `MESSAGE`:

| Coluna   | Tipo   |
|----------|--------|
| id       | UUID   |
| userName | String |
| message  | CLOB   |

No Docker, os dados ficam no volume `h2-data` montado em `/data`.
