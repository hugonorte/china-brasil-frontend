import type { Livro } from '~/types/content'

export type LivroTema = 'mandarim' | 'portugues' | 'infantil' | 'negocios' | 'viagem' | 'caligrafia'

export interface LivroCategoria {
  tema: LivroTema
  /** Rótulo exibido no card e usado como `genre` no JSON-LD. */
  label: string
  /** Nível do curso, quando o título informa. */
  nivel?: string
  /** Kits com vários livros/CDs. */
  isKit: boolean
}

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/**
 * Deriva categoria e nível a partir do título e da descrição do livro,
 * já que o livros.json não traz esses campos.
 */
export function getLivroCategoria(livro: Livro): LivroCategoria {
  const titulo = normalize(livro.titulo)
  const descricao = normalize(livro.descricao)

  let tema: LivroTema = 'mandarim'
  let label = 'Mandarim para brasileiros'

  if (titulo.includes('portugues')) {
    tema = 'portugues'
    label = 'Português para chineses'
  } else if (titulo.includes('criancas')) {
    tema = 'infantil'
    label = 'Mandarim infantil'
  } else if (titulo.includes('negocios')) {
    tema = 'negocios'
    label = 'Mandarim para negócios'
  } else if (titulo.includes('vou para a china')) {
    tema = 'viagem'
    label = 'Guia de viagem'
  } else if (titulo.includes('ideograma') || titulo.includes('caderno')) {
    tema = 'caligrafia'
    label = 'Caligrafia chinesa'
  }

  const nivelMatch = titulo.match(/basico|intermediario|avancado/)
  const niveis: Record<string, string> = {
    basico: 'Básico',
    intermediario: 'Intermediário',
    avancado: 'Avançado',
  }

  return {
    tema,
    label,
    nivel: nivelMatch ? niveis[nivelMatch[0]] : undefined,
    isKit: /\bkit\b/.test(descricao),
  }
}

export interface LivroColecao {
  id: string
  titulo: string
  subtitulo: string
  livros: Livro[]
}

/**
 * Organiza os livros e kits por coleção e nível, mantendo produtos
 * complementares próximos (ex.: Vol. 1 + Livro de Exercícios + Cadernos).
 */
export function getLivroColecoes(livros: Livro[]): LivroColecao[] {
  const bySlug = (slug: string) =>
    livros.find((l) => l.link_para_compra.replace(/\/+$/, '').endsWith(`/${slug}`))

  const definitions: Array<{ id: string; titulo: string; subtitulo: string; slugs: string[] }> = [
    {
      id: 'mandarim-brasileiros',
      titulo: 'Mandarim para Brasileiros — Curso e Complementos',
      subtitulo: 'Do nível básico ao avançado, com livro de exercícios e cadernos de caligrafia.',
      slugs: [
        'chines-para-brasileiros-vol-1-com-audio-em-mp3-basico',
        'curso-de-mandarim-livro-de-exercicios',
        '3-cadernos-para-treino-de-ideogramas-chineses',
        'curso-de-mandarim-intermediario',
        'curso-de-mandarim-avancado',
      ],
    },
    {
      id: 'kits-infantil',
      titulo: 'Kits de Mandarim e Coleção Infantil',
      subtitulo: 'Conjuntos completos com livros, áudios, DVD e atividades lúdicas.',
      slugs: [
        'aprenda-chines-com-a-professora-yuan-aiping-nivel-basico',
        'chines-com-a-professora-yuan-aiping',
        'chines-para-criancas-brincando-e-aprendendo-chines-com-a-professora-yuan',
      ],
    },
    {
      id: 'negocios-viagem',
      titulo: 'Mandarim para Negócios e Viagem',
      subtitulo: 'Vocabulário corporativo e guias práticos para viagens à China.',
      slugs: [
        'como-dizer-tudo-em-chines-nos-negocios-nivel-avancado',
        'eu-vou-para-a-china',
        'eu-vou-para-a-china-vol-2-edi-o-limitada-jogos-ol-mpicos-de-pequim-2008',
      ],
    },
    {
      id: 'portugues-chineses',
      titulo: 'Português do Brasil para Chineses',
      subtitulo: 'Volumes 1 e 2 voltados ao cotidiano e à cultura brasileira.',
      slugs: [
        'portugu-s-para-chineses-volume-1',
        'portugu-s-para-chineses-volume-2',
      ],
    },
  ]

  const used = new Set<string>()
  const colecoes: LivroColecao[] = definitions
    .map((def) => {
      const items = def.slugs
        .map((slug) => bySlug(slug))
        .filter((livro): livro is Livro => {
          if (!livro) return false
          used.add(livro.link_para_compra)
          return true
        })
      return {
        id: def.id,
        titulo: def.titulo,
        subtitulo: def.subtitulo,
        livros: items,
      }
    })
    .filter((c) => c.livros.length > 0)

  const restantes = livros.filter((l) => !used.has(l.link_para_compra))
  if (restantes.length > 0) {
    colecoes.push({
      id: 'outros',
      titulo: 'Outros Títulos',
      subtitulo: 'Publicações adicionais da livraria.',
      livros: restantes,
    })
  }

  return colecoes
}

/** Divide a descrição em parágrafos (o JSON usa quebras de linha). */
export function getLivroParagrafos(descricao: string): string[] {
  return descricao
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
}
