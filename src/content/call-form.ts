// The tap form at the foot of every new page (decision d28: three taps, two fields).
// Words from section 8 of the sector page drafts in website-copy/. The same on every page.

export const callForm = {
  taps: [
    {
      name: 'fixFirst',
      question: 'What should we fix first?',
      options: ['Missed calls', 'A website that brings calls', 'Retyping the same thing', 'Something else'],
    },
    {
      name: 'when',
      question: 'When?',
      options: ['This month', 'Next three months', 'Later this year', 'Just looking'],
    },
    {
      name: 'budget',
      question: 'What would you spend on a first step?',
      options: ['Under $500', '$500 to $2,500', 'Over $2,500', 'Not sure yet, guide me'],
    },
  ],
  nameLabel: 'Name',
  contactLabel: 'Phone or email',
  // The phone number follows this line; it comes from PHONE in src/content/site.ts.
  talk: 'Rather just talk? Call or text us at',
  // The About page only, where Nyah speaks as "I".
  talkNyah: 'Rather just talk? Call or text Nyah at',
  anyBusiness: "Don't see your business here? Book a call anyway.",
  // Beside the form on the six trade pages (1 Dec): the reader is already on their own trade's page.
  keepPlan: 'You keep the one-page plan whether you go ahead or not.',
  // Shown next to the field that needs it.
  nameError: 'Add your name.',
  contactError: 'Add a phone number with the area code, or an email address.',
  // Homepage call heading (copy deck, Part 1, section 8). Used where a page has no closing line of its own.
  defaultHeading: "Tell Us the Part of Your Week You'd Hand to Someone Else.",
}
