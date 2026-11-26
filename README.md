# PokéBuscador – Consumo de API Pública no React com Tailwind CSS

Aplicação **React** que consome a API pública **PokeAPI** (`https://pokeapi.co`), demonstrando requisições assíncronas com `async/await`, controle completo dos estados da interface (**Loading**, **Error**, **404 Not Found** e **Success**) e estilização responsiva com **Tailwind CSS**.

---

## 📋 Funcionalidades Implementadas

- **Parte 1 – Manipulação e Validação de Dados (`src/components/ExercicioGuiadoEffect.jsx`):**
  - Criação de uma função assíncrona com `async/await` (`carregarDestaqueInicial`) e execução dentro de um `useEffect` na montagem do componente para carregar um Pokémon em destaque automaticamente.
- **Parte 2 – Mini Projeto: Buscador de Dados (`src/App.jsx`, `src/components/PokemonCard.jsx`):**
  - Formulário controlado com `useState` onde a busca é disparada no evento `onSubmit`.
  - Tratamento visual claro para **Loading** (spinner animado), **Error** (falhas de rede ou HTTP 500+) e **Success** (exibição de sprite oficial, tipos, medidas, habilidades e barras de atributos em Cards do Tailwind).
- **Parte 3 – Tarefa de Casa / Desafio (`src/App.jsx`):**
  - Tratamento dedicado para retorno **HTTP 404 (Não Encontrado)**: exibe uma tela amigável informando que o Pokémon não existe e disponibiliza um botão **Limpar** para resetar o campo e o estado da busca.

---

## 🤔 Parte 4 – Reflexão (Para Pensar)

### 1. Por que o `useEffect` é o local ideal para chamadas de API?

No React, o corpo principal de um componente funcional deve ser **puro** — ou seja, dedicado apenas a calcular e retornar o JSX com base nas `props` e no `state` atuais. Fazer uma chamada `fetch()` diretamente no corpo do componente causaria dois problemas graves:
- A requisição seria disparada **a cada nova renderização** do componente;
- Como o retorno da API geralmente atualiza um estado (`setDados`), isso provocaria uma nova renderização, disparando outra requisição e criando um **loop infinito**.

O `useEffect` é o local ideal para chamadas de API automáticas (como carregar dados iniciais ao abrir a página) porque:
1. **Isola efeitos colaterais (*side effects*):** Executa a comunicação com sistemas externos **após** o React renderizar a interface na tela, sem bloquear a pintura inicial.
2. **Controla exatamente quando a requisição roda:** Através do **array de dependências** (`[]` para executar apenas na montagem, ou `[id]` para re-executar somente quando um parâmetro específico mudar), evitamos requisições duplicadas e loops infinitos.
3. **Permite limpeza (*cleanup*):** Possibilita cancelar requisições em andamento (via `AbortController`) caso o componente seja desmontado antes da resposta chegar, evitando atualizações de estado em componentes desmontados.

*(Observação: Quando a chamada depende de uma ação explícita do usuário, como clicar no botão "Buscar" de um formulário, ela deve ser disparada diretamente no handler do evento `onSubmit`, e não dentro de um `useEffect`.)*

---

### 2. Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?

A API nativa `fetch()` do JavaScript possui um comportamento importante: **ela só rejeita a Promise em falhas de rede** (como ausência de internet, erro de DNS, bloqueio de CORS ou servidor inacessível). Se o servidor responder com um código de erro HTTP — como **404 (Not Found)** ou **500 (Internal Server Error)** — o `fetch()` considera que houve uma resposta válida do servidor e **resolve a Promise normalmente**, sem cair no bloco `catch` por conta própria.

Por isso, usamos `try/catch` e `response.ok` em conjunto para cobrir os dois cenários:

- **`response.ok` (Erros HTTP – faixas 400 e 500):**
  A propriedade booleana `response.ok` só é `true` quando o status HTTP está entre `200` e `299`. Ao checar:
  ```js
  if (resposta.status === 404) {
    setNaoEncontrado(true);
    return;
  }
  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }
  ```
  conseguimos interceptar respostas de erro do servidor e lançar uma exceção manualmente (`throw new Error`), direcionando o fluxo para o tratamento de erro.

- **`try/catch/finally` (Erros de Rede + Exceções Lançadas):**
  O bloco `try` envolve toda a operação assíncrona. Se ocorrer uma falha de conexão (rede) **ou** se lançarmos um erro por `!resposta.ok`, a execução salta imediatamente para o bloco `catch (err)`, onde atualizamos o estado `error` para exibir um feedback amigável ao usuário sem quebrar a aplicação. Por fim, o `finally` garante que `setLoading(false)` seja executado em qualquer cenário (sucesso ou falha).

---

## 🚀 Como Executar Localmente

```bash
# 1. Instalar as dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:5173` no navegador.

---

## 📦 Como Subir para o GitHub (Entrega)

```bash
git init
git add .
git commit -m "feat: implementa buscador PokeAPI com async/await, useEffect, tratamento de 404 e Tailwind"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```
