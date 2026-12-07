import {discord, githubLink} from '../astro.config.mjs';

export {discord, githubLink};

export const MEE_ORIGIN = 'https://mee.foundation';

// Elepod's pages are served under /elepod on mee.foundation. The standalone
// build for elepod.mee.foundation (ELEPOD_STANDALONE=1, see
// .github/workflows/deploy_elepod.yml) serves the same pages from the root.
export const ELEPOD_BASE = import.meta.env.ELEPOD_STANDALONE ? '' : '/elepod';

// The "Join the beta" button stays hidden until there is somewhere to send people.
export const BETA_URL: string | null = null;

export type ElepodPageId = 'building' | 'roadmap' | 'words';

export const elepodHome = ELEPOD_BASE || '/';

export const elepodPages: {id: ElepodPageId; name: string; href: string}[] =
  [
    {
      id: 'building',
      name: "What we're building",
      href: `${ELEPOD_BASE}/building`,
    },
    {id: 'roadmap', name: 'Roadmap', href: `${ELEPOD_BASE}/roadmap`},
    {id: 'words', name: 'Words we use', href: `${ELEPOD_BASE}/words`},
  ];

export const elepodPage = (id: ElepodPageId) =>
  elepodPages.find((page) => page.id === id)!.href;
