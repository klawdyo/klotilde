# Klotilde 🪐

O **Klotilde** é um gerador de IDs curtos, aleatórios e ordenáveis no tempo, inspirado em conceitos como ULID e Snowflake, mas simplificado para o ecossistema TypeScript/Node.js.

Os IDs gerados são strings compactas (Base64-URL safe) que codificam a data de criação com precisão de milissegundos, seguidas por um componente de entropia aleatória para evitar colisões.

## ✨ Funcionalidades

- 🕒 **Ordenável por Tempo**: IDs gerados sequencialmente mantêm a ordem cronológica.
- 🧩 **Compacto**: Utiliza um alfabeto de 64 caracteres para gerar strings curtas.
- 🔍 **Decodificável**: Recupere a data exata de criação a partir do ID.
- 🧬 **Determinístico**: Permite forçar uma data ou componente aleatório específico.
- 📦 **Dual-Module**: Suporte nativo para ESM (`import`) e CommonJS (`require`).
- 🛡️ **TypeScript**: Tipagem completa incluída.

## 🚀 Instalação

```bash
npm install klotilde
```

## 🛠️ Uso Básico

```typescript
import { Klotilde } from 'klotilde';

// Gerar um novo ID baseado no agora
const id = new Klotilde();
id.toString(); // -> "KeW2zqj7FZSbOyo"

// Recuperar a data de um ID
const decoded = Klotilde.decode(id.toString());
decoded.date;   // -> 2026-03-01T12:00:00.000Z
decoded.random; // -> "1234567890"
```

## ⚙️ Funcionalidades Avançadas

### Geração Determinística
Você pode passar uma data específica ou um componente aleatório fixo para garantir que o mesmo ID seja gerado:

```typescript
const dataFixa = new Date('2025-01-01T10:00:00.000Z');
const randomFixo = '0000000001';

const k = new Klotilde(dataFixa, randomFixo);
console.log(k.toString()); // Sempre gerará o mesmo ID para esses inputs
```

### Uso com CommonJS
A lib suporta perfeitamente o formato legado do Node.js:

```javascript
const { Klotilde } = require('klotilde');
const k = new Klotilde();
```

## 📖 Referência da API

### `new Klotilde(date?: Date, random?: string)`
Cria uma nova instância de Klotilde e gera o ID correspondente.
- `date` (opcional): A data a ser codificada no ID. Padrão: `new Date()`.
- `random` (opcional): Uma string numérica de até 10 dígitos. Se não informada, 10 dígitos aleatórios são gerados.

#### Métodos da Instância:
- `toString()`: Retorna a string do ID codificado.
- `value`: Getter que retorna a string do ID codificado.

### `Klotilde.decode(encoded: string): KlotildeDecoded`
Método estático para decodificar um ID Klotilde.
- `encoded`: O ID em string.
- **Retorno**: Um objeto `KlotildeDecoded` contendo:
    - `date`: Objeto `Date` original.
    - `random`: String contendo o componente de entropia de 10 dígitos.

## 🏗️ Estrutura do ID
O ID é gerado a partir de um `BigInt` que concatena:
1. Data no formato `YYYYMMDDHHmmssSSS` (17 dígitos).
2. Random (10 dígitos).

Esse número gigante é então convertido para Base64 usando o alfabeto:
`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`

## ⚖️ Licença
MIT