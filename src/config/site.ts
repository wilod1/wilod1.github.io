// Single source of truth for site structure.
// The nav bar, tile grids and the under-construction gate all read from here.

export const SITE_NAME = "Wil's WebWorld"

export interface NavItem {
  label: string
  path: string
}

export const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Interests', path: '/interests' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
  { label: 'Blog', path: '/blog' },
]

export interface SubPageInfo {
  slug: string // used in the URL, e.g. /interests/film
  title: string // shown on the tile and as the page heading
}

export const interests: SubPageInfo[] = [
  { slug: 'film', title: 'Film' },
  { slug: 'books', title: 'Books' },
  { slug: 'music', title: 'Music' },
  { slug: 'icedtea', title: 'Iced Tea' },
  { slug: 'golf', title: 'Golf' },
  { slug: 'beagles', title: 'Beagles' },
]

export const projects: SubPageInfo[] = [
  { slug: 'convnext-adni', title: 'ConvNeXt ADNI' },
  { slug: 'divvy', title: 'Divvy' },
]

// Any path listed here redirects to /under-construction.
// When a page is finished, delete its line. Paths are lowercase, no trailing slash.
export const underConstruction: string[] = [
  '/interests/icedtea',
  '/interests/film',
  '/interests/books',
  '/interests/music',
  '/interests/composition',
  '/interests/golf',
  '/interests/beagles',
  '/projects',
  '/projects/convnext-adni',
  '/projects/divvy',
  '/contact',
  '/blog',
]
