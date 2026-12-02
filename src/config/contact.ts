// Everything shown on the Contact page lives here.

export interface ContactLink {
  label: string
  href: string // leave '' to hide the link until you have one
}

export const contact = {
  intro:
    'The best way to reach me is by email. I am happy to hear about projects, tutoring, or work.',
  email: 'wilod1@optusnet.com.au',
  // The file lives at public/resume/resume.pdf. Replace it any time; the link stays the same.
  resume: {
    href: 'resume/resume.pdf',
    label: 'Download resume',
    note: 'PDF',
  },
  // Delete the location line, or set it to '', to hide it.
  location: 'Brisbane, Australia',
  links: [
    { label: 'GitHub', href: 'https://github.com/wilod1' },
    { label: 'LinkedIn', href: '' },
  ] as ContactLink[],
}