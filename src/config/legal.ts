const contactEmail = 'support@animechampionsx.org';

export const legalPages = {
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'Learn how this Anime Champions X fan site handles browser-saved rankings and teams, site requests, and images from external sources.',
    intro: 'How this site handles the information you use while browsing guides and tools.',
    sections: [
      ['Search and calculators', 'Search terms and calculator inputs are processed in your browser. The site has no player accounts and does not ask for your Roblox credentials.'],
      ['Saved teams and rankings', 'The Team Builder and Tier List Maker store your selections in this browser when you click Save locally. Clear this site’s browser data to remove saved information.'],
      ['Hosting and external images', 'Our hosting provider may process standard request logs, including IP addresses. The site requests aggregate game statistics from Roblox. Some game images load from external hosts, which receive those image requests.'],
      ['Analytics and ads', 'This site currently uses no analytics or advertising integration. If that changes, this policy will be updated to describe the new services.'],
      ['Privacy questions', 'Use the email below for questions about this policy. Keep Roblox passwords and account credentials out of your message.'],
    ],
    email: contactEmail,
  },
  'terms-of-service': {
    title: 'Terms of Service',
    description: 'Read the terms for using this independent Anime Champions X fan site, including guides, calculators, reported codes, and external links.',
    intro: 'Terms for using the guides, tools and game information on this independent fan site.',
    sections: [
      ['Using the site', 'The site provides game information and planning tools for personal use. You can access the content without creating an account.'],
      ['Game changes and estimates', 'Prices, code availability, odds and mechanics can change with an update. Calculators show estimates based on the inputs and game data described on each tool. Check current in-game values before spending resources.'],
      ['External services', 'Roblox and other linked services set their own terms. This website does not operate the game or any Discord community and cannot manage player accounts or restore lost rewards.'],
      ['Corrections', 'If you find an error, send the affected URL and what you saw in game. Include a public announcement, screenshot date or game version when available.'],
    ],
    email: contactEmail,
  },
  copyright: {
    title: 'Copyright',
    description: 'Learn how this independent Anime Champions X fan site treats original writing, game artwork, trademarks, screenshots, and rights requests.',
    intro: 'Ownership and attribution for the site’s writing, tools and game media.',
    sections: [
      ['Site materials', 'The site’s original writing, tools and branding are published by the site operator. Rights in third-party materials remain with their respective owners.'],
      ['Game names and artwork', 'Anime Champions X, Roblox and other game names, logos, artwork and screenshots belong to their respective rights holders. The site uses game names to identify the games discussed in its guides.'],
      ['Rights requests', 'If you represent a rights holder, email the page URL, the material at issue, the work it relates to, and a way to contact you. Include enough detail for us to locate and review the material.'],
    ],
    email: contactEmail,
  },
  'about-us': {
    title: 'About Us',
    description: 'Meet the independent Anime Champions X fan site and learn how we document codes, champions, game mechanics, and calculator assumptions.',
    intro: 'A fan site for players checking codes, choosing champions or planning their next upgrade.',
    sections: [
      ['What you can do here', 'Find reported codes and follow the in-game redemption steps. Compare champions by role and element, check their banners and traits, or work through the beginner and Gem farming guides.'],
      ['How we check information', 'We attribute published reports and label version-specific game data. Code entries distinguish published reports from results verified by this site. Calculator pages explain their inputs and assumptions.'],
      ['Independent fan site', 'This site is run independently of Roblox and the Anime Champions X developers. We cannot change game mechanics, issue rewards or provide Roblox account support.'],
    ],
  },
  'contact-us': {
    title: 'Contact Us',
    description: 'Contact the Anime Champions X fan site to report an incorrect code, flag outdated champion information, or ask about site materials.',
    intro: 'Email the fan site about corrections, broken links or website materials.',
    sections: [
      ['Report an error', 'Send the page URL, the line or value you think is wrong, and what you saw instead. A public announcement or a dated screenshot is helpful when the game has recently changed.'],
      ['Report a code result', 'Include the exact code, its in-game message and the date you tried it. Leave out passwords, account details and any private information visible in screenshots.'],
      ['Roblox account or game support', 'Use the appropriate Roblox or game support channel for account, payment and in-game issues. This mailbox handles the fan website.'],
    ],
    email: contactEmail,
  },
} satisfies Record<string, { title: string; description: string; intro: string; sections: [string, string][]; email?: string }>;

export type LegalSlug = keyof typeof legalPages;
export const legalSlugs = Object.keys(legalPages) as LegalSlug[];
