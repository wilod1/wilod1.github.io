// Everything shown on the Projects page lives here. Edit this file to change the page text,
// stats, images and links without touching any layout code.

export interface ProjectLink {
  label: string
  href: string // leave '' until the link exists: the button shows greyed out
}

export interface Stat {
  label: string
  value: string
}

export interface MediaItem {
  src: string // relative to public/, e.g. 'images/projects/convnext/curves.png'
  alt: string
  caption?: string
}

export interface Project {
  id: string
  title: string
  kicker: string // small line above the title
  tags: string[]
  synopsis: string[] // one string per paragraph
  stats?: Stat[]
  media: MediaItem[]
  mediaStyle: 'figures' | 'browser' // plain captioned figures, or screenshots in a browser window
  links: ProjectLink[]
}

export interface UpcomingProject {
  id: string
  title: string
  kicker: string
  blurb: string
}

// DRAFT text: rewrite the synopses in your own words, and replace every 'TBC'.
export const projects: Project[] = [
  {
    id: 'convnext-adni',
    title: 'ConvNeXt: AD vs NC on ADNI',
    kicker: 'Deep learning · Medical imaging',
    tags: ['PyTorch', 'ConvNeXt', 'ADNI', 'Brain MRI'],
        synopsis: [
      "A ConvNeXt classifier trained from scratch to tell Alzheimer's disease (AD) apart from normal cognition (NC) in brain MRI from the ADNI dataset, evaluated per slice against a simple baseline.",
      'The biggest lessons were about method rather than architecture. Patient-level leakage is easy to introduce, because slices from the same person look alike: if they land on both sides of a split, test accuracy flatters the model. Splitting by subject before anything else fixed that.',
      'The second was overfitting. A large model trained from scratch on a small dataset memorises it quickly, and here it only edged out the baseline, which says more about the data than the model.',
    ],
    stats: [
      { label: 'ConvNeXt test slice accuracy', value: '77.3%' },
      { label: 'Baseline test slice accuracy', value: '76.8%' },
      { label: 'Split', value: '70 / 15 / 15' },
    ],
    media: [
      {
        src: 'images/projects/convnext/curves.png',
        alt: 'Training and validation curves',
        caption: 'Training and validation curves',
      },
      {
        src: 'images/projects/convnext/samples.png',
        alt: 'Grid of sample brain MRI slices',
        caption: 'Sample slices',
      },
    ],
    mediaStyle: 'figures',
    links: [
      { label: 'View code', href: 'https://github.com/wilod1/PatternAnalysis-2026/tree/topic-recognition' },
      { label: 'Read the README', href: 'https://github.com/wilod1/PatternAnalysis-2026/blob/topic-recognition/recognition/ConvNeXt_48849470/README.md' },
    ],
  },
    {
    id: 'divvy',
    title: 'Divvy',
    kicker: 'Browser extension · Web customisation',
    tags: ['Browser extension', 'Manifest V3', 'Local storage'],
    synopsis: [
      'A website personalisation tool that lets anyone customise their web experience. It began as a brief for a modification tool for neurodivergent web users and grew into an extension for everyone.',
      'It runs on Manifest V3 and keeps settings in local storage. It currently works best on text-based pages such as Wikipedia, a limit set by the time available.',
      'Divvy was built through an iterative design process with five other students. It went through focus groups and usability testing, and was awarded a high distinction for the semester. I authored the full settings page. The source repository is private.',
    ],
    media: [
      {
        src: 'images/projects/divvy/divvy-1.png',
        alt: 'The Divvy extension interface',
        caption: 'The extension interface',
      },
      {
        src: 'images/projects/divvy/divvy-2.png',
        alt: 'The full Divvy settings page',
        caption: 'The full settings page, which I authored',
      },
    ],
    mediaStyle: 'browser',
    links: [],
  },
]

export const upcoming: UpcomingProject[] = [
  {
    id: 'supersaw',
    title: 'Supersaw synth',
    kicker: 'Web Audio · Playable in your browser',
    blurb:
      'A supersaw synthesiser you can play right here on the page. Under construction.',
  },
  {
    id: 'sim',
    title: 'Probability sim',
    kicker: 'Mini game · Probabilistic methods',
    blurb:
      'A small game that simulates something using probabilistic methods. Under construction.',
  },
]