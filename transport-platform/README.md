# TransportaSP — Plataforma Multimodal de Transporte e Entregas

Plataforma que compara em tempo real as opções de transporte e entregas disponíveis em São Paulo e região, incluindo Uber, 99, Lalamove, Loggi, SPTrans, Metrô e rotas multimodais.

## Cenário de teste configurado

- **Origem:** Rua José Bento 480, Cambuci, São Paulo, SP
- **Destino:** Bairro Barcelona, São Caetano do Sul, SP
- O formulário vem pré-preenchido com esses endereços.

## Funcionalidades

| Feature | Status |
|---|---|
| Comparação de preços (Uber, 99, Lalamove, Loggi) | ✅ |
| Transporte público (SPTrans, Metrô, CPTM) | ✅ |
| Rotas multimodais (ex: UberX + Metrô + caminhada) | ✅ |
| Filtro pet-friendly | ✅ |
| Filtro "para na garagem" | ✅ |
| Seleção por tamanho do item (pequeno/médio/grande) | ✅ |
| Priorizar por custo, tempo ou conveniência | ✅ |
| Dicionário de endereços de SP (sem API externa) | ✅ |
| Estimativa de distância por Haversine (fallback) | ✅ |

## Como rodar localmente

### 1. Backend (API Node.js)
```bash
cd backend
npm install
cp .env.example .env
npm start
# Rodando em http://localhost:3001
```

### 2. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
# Abrir http://localhost:5173
```

## Endpoints da API

### `GET /api/health`
Verifica se a API está no ar.

### `POST /api/transport`
Busca opções de transporte de passageiros e entrega.

**Body:**
```json
{
  "origin": "Rua José Bento 480, Cambuci, São Paulo, SP",
  "destination": "Bairro Barcelona, São Caetano do Sul, SP",
  "serviceType": "passenger",
  "preferences": {
    "petFriendly": false,
    "garageStop": false,
    "prioritize": "cost"
  }
}
```

### `POST /api/delivery`
Busca opções de entrega de itens.

**Body:**
```json
{
  "origin": "...",
  "destination": "...",
  "itemSize": "small",
  "preferences": { "garageStop": true }
}
```

## Preços simulados (mercado SP, 2025)

| Serviço | Base | /km | /min | Mínimo |
|---|---|---|---|---|
| UberX | R$3,50 | R$1,80 | R$0,35 | R$8,00 |
| Uber Comfort | R$5,00 | R$2,20 | R$0,40 | R$12,00 |
| Uber Black | R$7,00 | R$3,50 | R$0,60 | R$20,00 |
| Uber Pet | R$4,50 | R$2,00 | R$0,38 | R$10,00 |
| 99Pop | R$3,00 | R$1,70 | R$0,30 | R$7,00 |
| 99Comfort | R$4,50 | R$2,00 | R$0,38 | R$10,00 |
| 99Top | R$6,50 | R$3,20 | R$0,55 | R$18,00 |
| Lalamove Moto | R$12,00 | R$2,00 | - | R$12,00 |
| Lalamove Carro | R$25,00 | R$3,50 | - | R$25,00 |
| Lalamove Van | R$45,00 | R$5,50 | - | R$45,00 |
| Loggi Moto | R$10,00 | R$1,90 | - | R$10,00 |
| SPTrans / Metrô | R$4,40 flat | - | - | R$4,40 |

## Arquitetura

```
transport-platform/
├── backend/                 # Node.js + Express
│   └── src/
│       ├── routes/          # transport.js, delivery.js
│       ├── services/        # uber, 99, lalamove, loggi, publicTransit, multimodal
│       └── utils/           # pricing, filters
└── frontend/                # React + Vite
    └── src/
        ├── components/      # SearchForm, ResultsPanel, ServiceCard, etc.
        ├── services/        # api.js
        └── utils/           # formatters.js
```

## Endereços reconhecidos automaticamente

O sistema inclui dicionário local de bairros e pontos de São Paulo (sem API externa):
- Todos os bairros centrais de SP (Cambuci, Paulista, Jardins, etc.)
- Cidades da Grande SP (Santo André, São Bernardo, Guarulhos, etc.)
- São Caetano do Sul (incluindo Bairro Barcelona)
- Estações de Metrô (Ana Rosa, Paraíso, Sé, etc.)

Para endereços não reconhecidos localmente, o sistema tenta a API pública do Nominatim (OpenStreetMap) quando disponível.

## Expansão futura

- Integrar SPTrans Olho Vivo API (token gratuito em sptrans.com.br/desenvolvedores)
- Integrar Google Maps Directions API para rotas exatas
- Adicionar scheduling (agendamento de viagens)
- Suporte a outras cidades (Rio de Janeiro, Curitiba, etc.)
- Cache de histórico de rotas do usuário
