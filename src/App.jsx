import { useState } from 'react';
import {
  Search,
  Loader2,
  WifiOff,
  SearchX,
  RotateCcw,
  Compass,
  AlertCircle,
} from 'lucide-react';
import { ExercicioGuiadoEffect } from './components/ExercicioGuiadoEffect';
import { PokemonCard } from './components/PokemonCard';

const SUGESTOES_RAPIDAS = ['charizard', 'gengar', 'lucario', 'snorlax', 'mewtwo'];

export function App() {
  // Parte 2: Estados do formulário e do ciclo da requisição (Loading, Error, NotFound, Success)
  const [termoBusca, setTermoBusca] = useState('');
  const [termoPesquisado, setTermoPesquisado] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [naoEncontrado, setNaoEncontrado] = useState(false);
  const [avisoValidacao, setAvisoValidacao] = useState('');

  // Dica: Como a busca é acionada pelo formulário/botão, a chamada da API fica na função do evento de submit
  const buscarPokemon = async (nomeOuId) => {
    const consultaLimpa = nomeOuId.trim().toLowerCase();

    if (!consultaLimpa) {
      setAvisoValidacao('Digite o nome ou o número (ID) de um Pokémon para buscar.');
      return;
    }

    setAvisoValidacao('');
    setLoading(true);
    setError(null);
    setNaoEncontrado(false);
    setPokemon(null);
    setTermoPesquisado(consultaLimpa);

    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(consultaLimpa)}`);

      // Parte 3 – Tarefa de Casa (Desafio): Tratamento específico para 404 (Não Encontrado)
      if (resposta.status === 404) {
        setNaoEncontrado(true);
        return;
      }

      // Outros erros HTTP (ex: 500, 503)
      if (!resposta.ok) {
        throw new Error(`Erro no servidor (HTTP ${resposta.status}). Tente novamente em instantes.`);
      }

      const dados = await resposta.json();
      setPokemon(dados);
    } catch (err) {
      // Falha de rede (sem internet, DNS, servidor inacessível) ou erro lançado acima
      setError(
        err.message === 'Failed to fetch'
          ? 'Falha na conexão com a internet. Verifique sua rede e tente novamente.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    buscarPokemon(termoBusca);
  };

  // Parte 3: Botão "Limpar" para resetar a busca e todos os estados
  const handleLimparBusca = () => {
    setTermoBusca('');
    setTermoPesquisado('');
    setPokemon(null);
    setError(null);
    setNaoEncontrado(false);
    setAvisoValidacao('');
  };

  const handleSelecionarSugestao = (nome) => {
    setTermoBusca(nome);
    buscarPokemon(nome);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Cabeçalho */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="p-2.5 rounded-2xl bg-indigo-600 text-white shadow-sm">
              <Compass className="w-6 h-6" />
            </span>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                PokéBuscador API
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Consumo de API pública (PokeAPI) com estados de Loading, Error, 404 e Success
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 self-start sm:self-center">
            React + Tailwind CSS
          </span>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Parte 1: Exercício Guiado (async/await chamado dentro de useEffect) */}
        <ExercicioGuiadoEffect onSelecionarPokemon={handleSelecionarSugestao} />

        {/* Parte 2 & Parte 3: Buscador de Dados */}
        <section className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <span className="inline-block px-2.5 py-0.5 text-xs font-semibold bg-emerald-50 text-emerald-700 rounded-full mb-2">
              Parte 2 &amp; Parte 3 – Mini Projeto e Desafio 404
            </span>
            <h2 className="text-xl font-bold text-slate-800">Buscar Pokémon</h2>
            <p className="text-sm text-slate-500 mt-1">
              Pesquise pelo nome (ex.: <code className="bg-slate-100 px-1 rounded">charizard</code>) ou ID (ex.:{' '}
              <code className="bg-slate-100 px-1 rounded">25</code>). Para testar o 404, busque algo inexistente como{' '}
              <code className="bg-slate-100 px-1 rounded">agumon</code>.
            </p>

            {/* Formulário de Busca */}
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col sm:flex-row gap-3" noValidate>
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={termoBusca}
                  onChange={(e) => {
                    setTermoBusca(e.target.value);
                    if (avisoValidacao) setAvisoValidacao('');
                  }}
                  placeholder="Digite o nome ou número do Pokémon..."
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none transition ${
                    avisoValidacao
                      ? 'border-red-500 bg-red-50/40 focus:ring-2 focus:ring-red-200'
                      : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'
                  }`}
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:bg-indigo-300 transition active:scale-[0.99]"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Buscando...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4" />
                      Buscar
                    </>
                  )}
                </button>

                {(termoBusca || pokemon || naoEncontrado || error) && (
                  <button
                    type="button"
                    onClick={handleLimparBusca}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-100 transition"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Limpar
                  </button>
                )}
              </div>
            </form>

            {avisoValidacao && (
              <p className="mt-2 text-xs font-medium text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                {avisoValidacao}
              </p>
            )}

            {/* Sugestões rápidas */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-slate-400">Sugestões:</span>
              {SUGESTOES_RAPIDAS.map((sugestao) => (
                <button
                  key={sugestao}
                  type="button"
                  onClick={() => handleSelecionarSugestao(sugestao)}
                  className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-xs font-semibold text-slate-600 capitalize transition"
                >
                  {sugestao}
                </button>
              ))}
            </div>
          </div>

          {/* ESTADO 1: LOADING */}
          {loading && (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 flex flex-col items-center justify-center text-center space-y-3">
              <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
              <h3 className="text-base font-bold text-slate-800">
                Consultando a Pokédex...
              </h3>
              <p className="text-sm text-slate-500">
                Buscando dados de &quot;{termoPesquisado}&quot; na PokeAPI.
              </p>
            </div>
          )}

          {/* ESTADO 2: ERROR (Falha de rede ou HTTP 500+) */}
          {error && !loading && (
            <div className="bg-white rounded-3xl border border-red-200 p-10 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                <WifiOff className="w-7 h-7" />
              </div>
              <div className="space-y-1 max-w-md">
                <h3 className="text-lg font-bold text-slate-900">
                  Ops! Ocorreu um erro na requisição
                </h3>
                <p className="text-sm text-slate-600">{error}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => buscarPokemon(termoPesquisado)}
                  className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition"
                >
                  Tentar Novamente
                </button>
                <button
                  type="button"
                  onClick={handleLimparBusca}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-100 transition"
                >
                  Limpar
                </button>
              </div>
            </div>
          )}

          {/* ESTADO 3 (Parte 3 – Desafio): VAZIO / NÃO ENCONTRADO (HTTP 404) */}
          {naoEncontrado && !loading && (
            <div className="bg-white rounded-3xl border border-amber-200 p-10 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <SearchX className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 max-w-md">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-100 text-amber-800">
                  HTTP 404 – Não Encontrado
                </span>
                <h3 className="text-xl font-extrabold text-slate-900">
                  Nenhum Pokémon encontrado para &quot;{termoPesquisado}&quot;
                </h3>
                <p className="text-sm text-slate-600">
                  Verifique se o nome está escrito corretamente em inglês (ex.:{' '}
                  <code className="bg-slate-100 px-1 rounded">bulbasaur</code>) ou tente buscar pelo número na Pokédex.
                </p>
              </div>
              <button
                type="button"
                onClick={handleLimparBusca}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
              >
                <RotateCcw className="w-4 h-4" />
                Limpar
              </button>
            </div>
          )}

          {/* ESTADO 4: SUCCESS (Exibição dos dados em Card Tailwind) */}
          {pokemon && !loading && !error && !naoEncontrado && (
            <PokemonCard pokemon={pokemon} />
          )}

          {/* Estado Inicial Ocioso (antes da primeira busca manual) */}
          {!pokemon && !loading && !error && !naoEncontrado && (
            <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-10 text-center">
              <p className="text-sm font-medium text-slate-600">
                Pronto para pesquisar! Digite o nome ou ID de um Pokémon acima e clique em{' '}
                <strong>Buscar</strong>.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Rodapé */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-400">
        Dados fornecidos pela PokeAPI (pokeapi.co) • Atividade de Integração com APIs no React
      </footer>
    </div>
  );
}

export default App;
