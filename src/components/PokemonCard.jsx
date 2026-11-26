import { Ruler, Weight, Shield, Zap } from 'lucide-react';

const CORES_TIPO = {
  normal: 'bg-stone-100 text-stone-700 border-stone-200',
  fire: 'bg-orange-100 text-orange-700 border-orange-200',
  water: 'bg-sky-100 text-sky-700 border-sky-200',
  electric: 'bg-amber-100 text-amber-800 border-amber-200',
  grass: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  ice: 'bg-cyan-100 text-cyan-700 border-cyan-200',
  fighting: 'bg-red-100 text-red-700 border-red-200',
  poison: 'bg-purple-100 text-purple-700 border-purple-200',
  ground: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  flying: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  psychic: 'bg-pink-100 text-pink-700 border-pink-200',
  bug: 'bg-lime-100 text-lime-700 border-lime-200',
  rock: 'bg-amber-100 text-amber-900 border-amber-300',
  ghost: 'bg-violet-100 text-violet-700 border-violet-200',
  dragon: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  dark: 'bg-slate-200 text-slate-800 border-slate-300',
  steel: 'bg-zinc-100 text-zinc-700 border-zinc-200',
  fairy: 'bg-rose-100 text-rose-700 border-rose-200',
};

const NOMES_STATS = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Especial',
  'special-defense': 'Def. Especial',
  speed: 'Velocidade',
};

// Parte 2: Exibição dos dados da API em Card estilizado com Tailwind CSS
export function PokemonCard({ pokemon }) {
  const imagemOficial =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default;

  const alturaEmMetros = (pokemon.height / 10).toFixed(1);
  const pesoEmKg = (pokemon.weight / 10).toFixed(1);

  return (
    <article className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Coluna Visual: Sprite Oficial, ID, Nome e Tipos */}
        <div className="md:col-span-5 bg-gradient-to-br from-slate-100 via-indigo-50/60 to-slate-100 p-8 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-slate-200">
          <span className="px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-xs font-mono font-bold text-slate-500 mb-4">
            #{String(pokemon.id).padStart(3, '0')}
          </span>

          {imagemOficial ? (
            <img
              src={imagemOficial}
              alt={pokemon.name}
              className="w-44 h-44 object-contain drop-shadow-md transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="w-44 h-44 rounded-2xl bg-slate-200/60 flex items-center justify-center text-xs text-slate-400">
              Sem imagem
            </div>
          )}

          <h3 className="mt-4 text-2xl font-extrabold text-slate-900 capitalize">
            {pokemon.name}
          </h3>

          {/* Badges de Tipo */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {pokemon.types.map(({ type }) => (
              <span
                key={type.name}
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${
                  CORES_TIPO[type.name] || 'bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {type.name}
              </span>
            ))}
          </div>
        </div>

        {/* Coluna de Dados Técnicos: Medidas, Habilidades e Atributos Base */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          {/* Altura e Peso */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
                <Ruler className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Altura</p>
                <p className="text-base font-bold text-slate-900">{alturaEmMetros} m</p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600">
                <Weight className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Peso</p>
                <p className="text-base font-bold text-slate-900">{pesoEmKg} kg</p>
              </div>
            </div>
          </div>

          {/* Habilidades */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              Habilidades
            </h4>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities.map(({ ability, is_hidden }) => (
                <span
                  key={ability.name}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold capitalize"
                >
                  {ability.name.replace('-', ' ')}
                  {is_hidden && <span className="text-slate-400 font-normal"> (oculta)</span>}
                </span>
              ))}
            </div>
          </div>

          {/* Estatísticas Base */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-indigo-500" />
              Atributos Base
            </h4>
            <div className="space-y-2.5">
              {pokemon.stats.map(({ stat, base_stat }) => {
                const porcentagem = Math.min(100, Math.round((base_stat / 180) * 100));
                return (
                  <div key={stat.name} className="grid grid-cols-12 items-center gap-2 text-xs">
                    <span className="col-span-4 font-medium text-slate-600">
                      {NOMES_STATS[stat.name] || stat.name}
                    </span>
                    <span className="col-span-2 font-mono font-bold text-slate-900 text-right">
                      {base_stat}
                    </span>
                    <div className="col-span-6 h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-indigo-600 transition-all duration-500"
                        style={{ width: `${porcentagem}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
