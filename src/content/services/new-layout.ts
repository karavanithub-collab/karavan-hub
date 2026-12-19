// Service pages in the new layout (teal top with the leaf and prices, the example block, the three options as
// brush-tree cards, work, questions with the photo, the short form). A service listed here renders with
// ServicePageNew (src/components/site/service-new/); the others keep ServicePage until each is made real with Nyah's yes.
// Automation: made real 18 Dec 2026 (Nyah: "Yes, replace it").
import type { FlowName } from '@/components/site/service-new/Flow'

export type NewLayout = {
  flow: FlowName
  leaf: string
  head: { h2: string; lead: string }
  // The phrase owners search, as a small label beside "All Services" (never in the headline).
  label?: string
  read?: { before: string; label: string; href: string }
}

export const newLayout: Record<string, NewLayout> = {
  // Website Design: made real 18 Dec 2026 (Nyah: "Yes, replace it"). The six steps of its example are Arthur's drafts, live "for now".
  'websites-and-branding': {
    flow: 'websites',
    leaf: '/images/services/leaf-websites.jpg',
    head: {
      h2: 'One Visitor, From the Search to Your Phone.',
      lead: 'Follow one visitor through a landscaping business’s new website. Pick a step to see what used to happen, and what happens now.',
    },
    label: 'Website Design for Small Businesses',
  },
  automation: {
    flow: 'automation',
    leaf: '/images/services/leaf-automation.jpg',
    head: {
      h2: 'One Job, From the First Call to Paid. Typed Once.',
      lead: 'Follow one job through a heating and plumbing business. Pick a step to see what used to happen, and what happens now.',
    },
    label: 'AI Automation for Small Businesses',
    read: { before: 'Missing calls while you’re on a job?', label: 'Read: Text Back the Calls You Miss', href: '/insights/auto-reply-automation' },
  },
}
