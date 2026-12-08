export interface NavItem {
  label: string
  to?: string
  children?: NavItem[]
}

export interface NavLink {
  label: string
  to: string
}

/**
 * Menu principal unificado do site (desktop, mobile e rodapé).
 * Ordem definitiva:
 * Início | Treinamento In Company | Consultoria | Livros | Intercâmbio Cultural | Sobre | Contato
 */
export const desktopNavLinks: NavLink[] = [
  { label: 'Início', to: '/' },
  { label: 'Treinamento In Company', to: '/conexao-empresarial-estrategica/treinamento-executivos' },
  { label: 'Consultoria', to: '/conexao-empresarial-estrategica/consultoria' },
  { label: 'Livros', to: '/livros-e-publicacoes' },
  { label: 'Intercâmbio Cultural', to: '/intercambio-cultural' },
  { label: 'Sobre', to: '/sobre-a-china-brasil' },
  { label: 'Contato', to: '/contato' },
]

/** Hyperlinks legais exibidos no rodapé do site. */
export const legalLinks: NavLink[] = [
  { label: 'Política de Privacidade', to: '/politica-de-privacidade' },
  { label: 'Termos de Uso', to: '/termos-de-uso' },
]

export const navigationMenu: NavItem[] = desktopNavLinks.map((link) => ({
  label: link.label,
  to: link.to,
}))
