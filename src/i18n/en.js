export default {
  header: { home: 'IstraAds – home', services: 'Our services', language: 'Choose language' },
  hero: {
    eyebrow: 'Digital solutions for Istria',
    title: 'Marketing in Istria', line1: 'Your next client', line2: 'starts here.',
    subStrong: 'Websites', sub: ', SEO and GEO, Facebook and Instagram ads, and digital solutions for businesses in Istria.',
    subEnd: 'Tell us your goal.', down: 'Explore what we do'
  },
  form: {
    badge: 'Free, no obligation', title: 'Request a free analysis',
    intro: 'Select everything you are interested in and we will get back to you with a suggested next step.',
    successTitle: 'Thank you! Your enquiry has been sent.', successText: 'We will contact you using the details you provided.', again: 'Send another enquiry',
    step1: 'What are you interested in?', hint: 'You can select more than one service', selected: 'Selected',
    services: ['Website design', 'SEO', 'GEO', 'Google Ads', 'Facebook and Instagram ads', 'Social media management', 'Photo and video content', 'AI chatbot', 'App / online booking', 'Google Business Profile', 'Not sure – advise me'],
    serviceError: 'Please select at least one service.',
    step2: 'Your details', name: 'Full name', namePh: 'Your name', email: 'Email address', emailPh: 'name@company.com', phone: 'Phone number', optional: 'optional',
    step3: 'Your goal', message: 'Briefly describe what you need', messagePh: 'Example: I need a website and more customer enquiries...',
    trap: 'Leave empty', sending: 'Sending...', submit: 'Send enquiry',
    fine: 'We use your data only to reply to your enquiry. Read more in our', fineLink: 'privacy notice',
    errors: {
      400: 'Please check the information you entered and try again.',
      503: 'The contact form is not set up yet. Please try again later.',
      502: 'We cannot send your enquiry right now. Please try again later.',
      other: 'Sending failed. Please try again.'
    }
  },
  services: {
    kicker: 'What we do', title: 'Everything your business needs to grow online.',
    intro: 'We help businesses in Istria reach customers through website design, SEO, GEO and digital advertising. From your first website to ads, automation and new enquiries. Choose a single service or the combination that fits your goals.',
    cards: [
      ['Website design', 'Modern, fast and clear websites and landing pages that present your offer and make it easy to get in touch.'],
      ['SEO', 'Technical SEO, content optimisation and local search, so that potential customers can find you more easily on Google.'],
      ['GEO', 'Optimisation for AI search (Generative Engine Optimization): clear content, technical accessibility and consistent business information, so that AI tools can better understand your offer.'],
      ['Facebook and Instagram ads', 'Planning, creating and optimising Meta campaigns aimed at messages, enquiries and new potential customers.'],
      ['Google advertising', 'Google Ads campaigns that show your offer to people while they are actively searching for products and services.'],
      ['Social media management', 'Content planning, visuals, posts and management of your Facebook and Instagram profiles for a professional online presence.'],
      ['Photo and video content', 'Ideas, shooting and editing of content for ads and social media that clearly shows what you do.'],
      ['AI chatbots', 'Smart assistants for existing websites that can answer frequently asked questions and guide visitors towards an enquiry.'],
      ['App development', 'Business apps and online ordering and appointment booking systems tailored to the way you work.'],
      ['Google Business Profile', 'Setting up and optimising your Google profile for a stronger local presence and easier contact with customers.']
    ],
    ctaText: 'Not sure which service you need?', ctaLink: 'Tell us your goal →'
  },
  process: {
    kicker: 'How we work', title: 'From enquiry to delivery in four steps.',
    steps: [
      ['Enquiry', 'Fill in the short form and describe what you want to achieve.'],
      ['Analysis', 'We review your offer and online presence. The analysis is free and comes with no obligation.'],
      ['Proposal', 'We suggest services and next steps that match your goals.'],
      ['Delivery', 'Once you approve, we start building, publishing and fine-tuning.']
    ]
  },
  local: {
    title: 'Marketing in Istria for local businesses',
    text: 'IstraAds offers digital marketing focused on businesses in Istria: websites, SEO, GEO, Google and Meta ads, social media and visual content for tradespeople, restaurants and bars, holiday rental hosts, family farms and service businesses. The plan depends on where you operate, who your customers are and whether your business is seasonal.',
    citiesTitle: 'Marketing by town and area in Istria',
    outside: 'Based outside Istria? See', outsideLink: 'remote marketing services across Croatia'
  },
  faq: {
    title: 'Frequently asked questions',
    q1: 'Which marketing services does IstraAds offer?',
    a1: 'Website design, SEO and GEO, Google, Facebook and Instagram ads, social media management, photo and video content, AI chatbots, booking apps and Google Business Profile setup and optimisation.',
    q2: 'What is GEO?',
    a2: 'GEO (Generative Engine Optimization) means adapting a website and its content to AI-assisted search, such as ChatGPT, Perplexity and Google AI Overviews. It builds on SEO: useful and accurate content, a technically accessible website and consistent business information all matter. Appearing in AI answers cannot be guaranteed.',
    q3: 'How do I request an analysis?', a3Before: 'Fill in the', a3Link: 'short form', a3After: '. The analysis is free and comes with no obligation.',
    q4: 'What is the difference between SEO and ads?',
    a4: 'SEO improves your visibility in unpaid search results over the long term. Paid ads are shown only while the campaign is running and has a budget.'
  },
  footer: { explore: 'Explore', region: 'Istria, Croatia', cta: 'Send an enquiry', tagline: 'Digital solutions for businesses in Istria.', contact: 'Contact', privacy: 'Privacy', cookies: 'Cookies', services: 'Services', cities: 'Towns' },
  page: {
    locale: 'en_GB', enquire: 'Send an enquiry', crumbs: 'Breadcrumb', home: 'Marketing in Istria',
    heading: (name) => `Marketing ${name}`,
    subheading: (l) => `Digital marketing for businesses ${l}`,
    serviceName: (name) => `Digital marketing – ${name}`, serviceType: 'Digital marketing',
    cta: 'Request a free analysis →', ourServices: 'Our services',
    servicesText: 'IstraAds offers website design, SEO and GEO, Google, Facebook and Instagram ads, social media management, photo and video content, AI chatbots, booking apps and Google Business Profile optimisation.',
    allServices: 'See all services', otherAreas: 'Other areas'
  }
}
