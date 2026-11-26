import { useState, useEffect } from 'react';
import { Sparkles, Loader2, AlertTriangle, RefreshCw } from 'lucide-react';

// Parte 1 – Manipulação e Validação de Dados (Exercício Guiado):
// Função assíncrona com async/await chamada dentro de um useEffect na montagem do componente.
export function ExercicioGuiadoEffect({ onSelecionarPokemon }) {
  const [destaque, setDestaque] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const carregarDestaqueInicial = async () => {
    setLoading(true);
    setError(null);

    try {
      const resposta = await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');

      // O fetch não lança erro sozinho em HTTP 404/500; verificamos response.ok manualmente
      if (!resposta.ok) {
        throw new Error(`Erro HTTP ao carregar destaque: ${resposta.status}`);
      }

      const dados = await resposta.json();
      setDestaque(dados);
    } catch (err) {
      setError(err.message || 'Falha ao conectar com a PokeAPI.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarDestaqueInicial();
  }, []); // Array vazio: executa automaticamente uma vez quando o componente é montado

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="inline-block px-2.5 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-full mb-2">
            Parte 1 – Exercício Guiado (async/await no useEffect)
          </span>
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Requisição Automática na Montagem
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Este bloco executa uma função <code className="bg-slate-100 px-1 rounded">async/await</code> dentro de{' '}
            <code className="bg-slate-100 px-1 rounded">useEffect</code> assim que a página abre.
          </p>
        </div>

        {/* Estados da requisição automática: Loading, Error e Success */}
        <div className="sm:min-w-[260px]">
          {loading && (
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
              <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0" />
              <span>Carregando destaque...</span>
            </div>
          )}

          {error && !loading && (
            <div className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                {error}
              </span>
              <button
                type="button"
                onClick={carregarDestaqueInicial}
                className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-800 transition"
                title="Tentar novamente"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {destaque && !loading && !error && (
            <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <div className="flex items-center gap-3">
                <img
                  src={
                    destaque.sprites?.other?.['official-artwork']?.front_default ||
                    destaque.sprites?.front_default
                  }
                  alt={destaque.name}
                  className="w-12 h-12 object-contain"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                    Destaque #{String(destaque.id).padStart(3, '0')}
                  </p>
                  <p className="text-sm font-extrabold text-slate-900 capitalize">
                    {destaque.name}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelecionarPokemon(destaque.name)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 text-white hover:bg-amber-600 transition"
              >
                Inspecionar
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
