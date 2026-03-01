Gerador de ids aleatórios e ordenáveis
Os ids são gerados em base 62, mas é possível substituir o alfabeto.
Os ids são gerados baseados no tempo atual e também a partir do id é possível obter o tempo.

```typescript
  // Instanciando
  const k = new Klotilde()

  // Gerando um id
  k.toString(); // -> q5yGYAerfym3p

  // Decodificando um id
  Klotilde.decode('q5yGYAerfym3p'); // -> 2026-03-01T11:48:46.000Z
```