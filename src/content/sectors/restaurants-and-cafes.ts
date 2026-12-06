import type { Sector } from './types'
import { SERVICE_PATHS, HEWAD_WORK } from '../site'

// Source: website-copy/2026-11-07_restaurants-page-draft.md, sections 1 to 8.
export const restaurantsAndCafes: Sector = {
  slug: 'restaurants-and-cafes',
  name: 'Restaurants and Cafés',
  line: 'A menu and ordering page you can change yourself.',
  seo: {
    // Title pattern and serving line: d47 row 2. The description ends with SERVING_LINE (src/content/site.ts).
    title: 'Online Ordering for Restaurants | Karavan IT Hub, Niagara',
    description:
      'An ordering page on your own site, using the ordering your register already has, linked from Google and the menu. One fixed price, nothing per order. For takeout and family restaurants. Based in Niagara, Ontario. Serving businesses across Canada and the United States.',
  },
  hero: 'A',
  heroA: {
    h1: 'Keep the Money the Delivery Apps Take.',
    paras: [
      'If you run a takeout counter or a family restaurant, you know the statement: what the order came to, and what reached you.',
      'We put an ordering page on your own site, using the ordering your register already has, and link it from Google, Instagram, the menu and the bag. One fixed price. Nothing per order.',
    ],
  },
  heroB: {
    h1: 'Your regulars order from you. Nothing goes to an app.',
    paras: [
      "Friday, 6:40. The regular who orders every week is on his phone. If you run a restaurant, you know which app he's about to open, and what it keeps.",
      'Your own ordering page, linked everywhere he already looks, and a text back with the menu link when the phone rings out at rush.',
    ],
  },
  // TRY, 6 Dec (w24, waiting for Nyah's yes): a café table by a sunny window, free on Unsplash, no people
  // (https://unsplash.com/photos/a-room-with-a-table-chairs-and-a-window-hVV-xFbOtRA). Dev server only until it is saved into public/.
  // The caption is Arthur's draft.
  photo: {
    src: 'https://images.unsplash.com/photo-1732472613570-8618d77339dd?w=900&h=900&fit=crop&q=80',
    caption: 'ordered straight from you',
  },
  week: {
    h2: 'Online Ordering and Missed-Call Texts for Restaurants',
    intro: '',
    said: [
      "It's a huge amount of money the apps take.",
      "The reports don't match each other, so the books are a fight.",
      'The phone rings through the dinner rush and nobody can get it.',
      'A St. Catharines owner put it plainly on CHCH: on a hundred dollars of food through his own ordering, he keeps the hundred. Through the apps, thirty to thirty-five of it would be gone.',
      'TouchBistro and Square both include an ordering page in what you already pay. Nothing points customers to it, and nobody has had a Monday to switch it on.',
    ],
    close:
      "Most of that is fixed with what's already on your counter. It needs switching on, writing in your words and linking from the places people already look, by someone you can still reach after the rush.",
  },
  setup: {
    h2: 'What We Set Up for Restaurants',
    rows: [
      {
        problem: 'The apps take a share of every order.',
        fix: 'An ordering page on your own site, using the ordering your register already has, linked from Google, Instagram, the menu and the bag sticker. One fixed price for your restaurant, said up front. Nothing per order.',
        tags: [{ label: 'Websites and Branding · website and ordering', href: SERVICE_PATHS[1] }],
      },
      {
        problem: 'The phone rings at rush and nobody can get it.',
        fix: 'Missed the call? They still get your menu. A text goes back with the ordering link, and calls that need a person still ring the counter.',
        tags: [{ label: 'Automation · missed-call text-back', href: SERVICE_PATHS[2] }],
      },
      {
        problem: "Google says you're closed, or the hours are last year's.",
        fix: 'Your Google listing says open, with the right hours and an order button that works. Price change? One message to us, and we update the site and Google to match.',
        tags: [{ label: 'Websites and Branding · Google, and monthly care', href: SERVICE_PATHS[1] }],
      },
      {
        problem: "The booking that didn't show.",
        fix: 'A text the day before, with a tap to confirm. The consent for it is taken when they book.',
        tags: [{ label: 'Automation · reminders', href: SERVICE_PATHS[2] }],
      },
      {
        problem: "The numbers don't match, so the books are a fight.",
        fix: "One screen with today's numbers, the same ones your bookkeeper sees: sales by channel, what the apps kept this month, food cost, labour cost.",
        tags: [{ label: 'Custom Software · one screen', href: SERVICE_PATHS[3] }],
      },
      {
        problem: 'Busier than a page can handle.',
        fix: "Your own ordering app, with a kitchen screen and a driver app, so your own driver delivers the orders. We've built one, for a restaurant that was tired of paying the apps.",
        tags: [{ label: 'Custom Software', href: SERVICE_PATHS[3] }],
      },
    ],
    promise: [
      "We won't put a bot between you and your customers. Nothing we build answers an allergy question on its own; those always go to your staff. Replies are drafted, and you press send. Your sales numbers never go into public AI tools.",
    ],
    after:
      'Friday, 6:40. A regular orders from your page. The whole price lands in your register, the kitchen screen shows it, and nobody on the counter retyped it.',
    aside: "It comes in on the screen you already have, next to the app tablets. It's the quiet one.",
  },
  freeCall: {
    h2: 'Start With a Free Call',
    paras: [
      "Twenty minutes with our team, between lunch and dinner. You tell us what the apps took last month, and what else eats the Monday. We tell you what we'd set up first, and the price.",
      "If the apps are still worth it for you, we'll tell you.",
      'Most owners tie it to a date they already have: patio season, or Ramadan. We build to that.',
    ],
  },
  who: {
    h2: "Who You'll Be Talking To",
    paras: [
      'You deal with one person on our team from the first call to the last, so you never explain your business twice.',
      'Our engineers do the building. You hear back from a person on our team within one business day.',
    ],
    work: {
      label: "Work we've built.",
      link: HEWAD_WORK.link,
      paras: [
        'Hewad Kabob, Niagara Falls and St. Catharines: three months of social media, with the branding, the videos and the captions.',
        "And for a restaurant we can't name: an ordering app on iPhone and Android, a driver app, a kitchen screen that updates live and card payments, published to both app stores, with backups in place.",
      ],
    },
  },
  cost: {
    h2: 'What It Costs',
    intro: 'First steps start at $495 and builds at $2,000, plus HST. The price is in writing before we start.',
    items: [
      {
        name: 'The set-up job:',
        text: 'from $495, plus HST. The ordering your Square, Clover, TouchBistro or Toast already has, switched on and linked from Google, with the order-ready texts in your words.',
      },
      { name: 'Missed-call text-back, or the day-before reminder:', text: 'from $2,000, plus HST.' },
      { name: 'A site with your menu and an ordering page:', text: 'from $2,500, plus HST. Nothing per order.' },
      { name: 'Monthly care,', text: 'so a price change is one message: from $129 a month, plus HST.' },
      { name: 'Your own ordering app:', text: 'quoted after the free call.' },
    ],
    tiersLine: 'The full tiers for each service are on its own page.',
    comparison:
      "For comparison, Uber Eats Canada's published rates run from 20 to 30 per cent of each order depending on the plan, and DoorDash Canada's from 20 to 29 (their own pages, read 25 Oct 2026).",
  },
  faq: {
    h2: 'Questions Restaurant Owners Ask',
    items: [
      {
        q: 'Do we have to change our register?',
        a: 'No. We use the ordering that Square, Clover, TouchBistro or Toast already has, and link it from your own site. Nothing new on the counter.',
      },
      {
        q: 'Is there a fee per order?',
        a: 'Not from us. One fixed price, in writing, and the page is yours. Your card processor still takes its usual rate on each payment, as it does now.',
      },
      {
        q: 'Who owns the website and the domain?',
        a: 'You do. The domain is registered in your name, and the site stays yours if we ever part ways.',
      },
      {
        q: 'Will the phone text sound like a robot?',
        a: "It's a text with your restaurant's name and the menu link, in words you approved, and it says it's automatic. Anyone who needs a person still rings the counter.",
      },
      {
        q: "We're a bakery. Is this for us?",
        a: 'Yes. Cake and holiday pre-orders in one place: a date and a deposit, with no messages to chase. The same fixed price.',
      },
      {
        q: 'Should we come off the apps altogether?',
        a: "Often no. Most owners keep them for new customers and move the regulars to their own page, where the whole price reaches them. If your statements say the apps still earn their keep, we'll tell you that.",
      },
      {
        q: "We're outside Canada. Is this for us?",
        a: "Yes. The app rates named on this page are the Canadian ones. Square, Clover, TouchBistro and Toast are sold on both sides of the border. Tell us where you are on the free call.",
      },
    ],
  },
  call: { h2: 'Tell Us What the Apps Took Last Month' },
}
