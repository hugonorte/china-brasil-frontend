/**
 * Assuntos do formulário de contato.
 *
 * O formulário envia apenas a `key`. O e-mail de destino é decidido no servidor
 * (backend/api/contato.php > SUBJECTS), nunca pelo navegador: assim ninguém
 * consegue usar o formulário para enviar mensagens a endereços arbitrários.
 * Ao incluir ou renomear uma chave aqui, atualize também o mapa no PHP.
 */
export const contactSubjectGroups = [
  {
    label: 'Treinamento In Company e Cursos',
    options: [
      { key: 'incompany-executivos-brasileiros', label: 'Treinamento In Company: mandarim para executivos brasileiros' },
      { key: 'incompany-executivos-chineses', label: 'Treinamento In Company: português do Brasil para executivos chineses' },
      { key: 'curso-formacao-professores', label: 'Curso de formação de professores' },
    ],
  },
  {
    label: 'Consultoria Brasil–China',
    options: [
      { key: 'consultoria-abertura-empresas', label: 'Consultoria: abertura de empresas' },
      { key: 'consultoria-networking', label: 'Consultoria: networking' },
      { key: 'consultoria-delegacoes', label: 'Consultoria: acompanhamento de delegações' },
    ],
  },
  {
    label: 'Livros, Intercâmbio Cultural e outros',
    options: [
      { key: 'livros-duvidas', label: 'Livros e Materiais Didáticos' },
      { key: 'producao-grafica-china', label: 'Produção gráfica e impressão de livros na China' },
      { key: 'intercambio', label: 'Intercâmbio Cultural' },
      { key: 'palestras', label: 'Palestras' },
    ],
  },
] as const

export type ContactSubjectKey = (typeof contactSubjectGroups)[number]['options'][number]['key']

export const contactSubjectKeys = contactSubjectGroups.flatMap((group) =>
  group.options.map((option) => option.key),
) as [ContactSubjectKey, ...ContactSubjectKey[]]

export function isContactSubject(value: unknown): value is ContactSubjectKey {
  return typeof value === 'string' && (contactSubjectKeys as string[]).includes(value)
}
