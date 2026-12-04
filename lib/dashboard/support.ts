/** Sample support inbox data. Replace with API calls once the backend exists. */

export type ConversationStatus = 'open' | 'pending' | 'resolved';
export type MessageAuthor = 'customer' | 'agent';

export type ChatMessage = {
  id: string;
  author: MessageAuthor;
  text: string;
  /** Display time, e.g. "09:39 AM". */
  time: string;
};

export type VisitedPage = { label: string; duration: string };

export type Conversation = {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  plan: 'Starter' | 'Pro' | 'Business';
  status: ConversationStatus;
  unread: boolean;
  /** Short relative time shown in the list. */
  ago: string;
  /** Where the customer is chatting from. */
  source: string;
  messages: readonly ChatMessage[];
  visited: readonly VisitedPage[];
  chatId: string;
  duration: string;
  startedOn: string;
  form: string;
};

export const conversations: readonly Conversation[] = [
  {
    id: 'c1',
    name: 'Steven Miller',
    email: 's.miller@mail.com',
    phone: '+1 215 844 9774',
    location: 'New York, NY, USA',
    plan: 'Pro',
    status: 'open',
    unread: true,
    ago: '15s',
    source: 'chatting on page',
    chatId: 'RJL354332',
    duration: '1 min 30s',
    startedOn: 'Contact Us',
    form: 'Kitchen configurator',
    visited: [
      { label: 'Contact Us', duration: '3m 23 s' },
      { label: 'Configurator', duration: '10m 13s' },
      { label: 'Homepage', duration: '30 s' },
    ],
    messages: [
      {
        id: 'm1',
        author: 'customer',
        time: '09:39 AM',
        text: "I can't find the conditional logic option in the form builder to finish my survey. Is it possible?",
      },
      {
        id: 'm3',
        author: 'agent',
        time: '09:41 AM',
        text: "Hi, I've enabled conditional logic on your workspace and added your survey to the new rules.",
      },
      {
        id: 'm4',
        author: 'agent',
        time: '09:41 AM',
        text: 'A new version is saved under “Survey - v2”.',
      },
      {
        id: 'm5',
        author: 'customer',
        time: '09:42 AM',
        text: "Perfect! That's exactly what I needed.",
      },
    ],
  },
  {
    id: 'c2',
    name: 'Priya Nair',
    email: 'priya@flowworks.com',
    phone: '+44 20 7946 0321',
    location: 'London, UK',
    plan: 'Business',
    status: 'open',
    unread: true,
    ago: '30s',
    source: 'chatting on page',
    chatId: 'QKM118204',
    duration: '4 min 10s',
    startedOn: 'Pricing',
    form: 'Customer feedback',
    visited: [
      { label: 'Pricing', duration: '2m 02 s' },
      { label: 'Integrations', duration: '5m 40s' },
    ],
    messages: [
      {
        id: 'm1',
        author: 'customer',
        time: '09:20 AM',
        text: 'Is there an option to return to a saved draft after the form has been published?',
      },
    ],
  },
  {
    id: 'c3',
    name: 'Marcus Lee',
    email: 'marcus@northwind.io',
    phone: '+1 415 555 0192',
    location: 'San Francisco, CA, USA',
    plan: 'Pro',
    status: 'open',
    unread: false,
    ago: '45s',
    source: 'last seen 2 min ago',
    chatId: 'LTP902771',
    duration: '6 min 05s',
    startedOn: 'Docs',
    form: 'Event registration',
    visited: [
      { label: 'Docs', duration: '1m 12 s' },
      { label: 'Webhooks', duration: '7m 48s' },
    ],
    messages: [
      {
        id: 'm1',
        author: 'customer',
        time: '08:55 AM',
        text: 'What is the length limit of a webhook payload?',
      },
      {
        id: 'm2',
        author: 'agent',
        time: '08:58 AM',
        text: 'Payloads can be up to 1 MB. Larger submissions are sent as a link to the response.',
      },
    ],
  },
  {
    id: 'c4',
    name: 'Aisha Khan',
    email: 'aisha@studio.co',
    phone: '+971 4 555 0148',
    location: 'Dubai, UAE',
    plan: 'Pro',
    status: 'pending',
    unread: false,
    ago: '2m',
    source: 'last seen 12 min ago',
    chatId: 'WBC447190',
    duration: '3 min 22s',
    startedOn: 'Templates',
    form: 'Job application',
    visited: [{ label: 'Templates', duration: '3m 22 s' }],
    messages: [
      {
        id: 'm1',
        author: 'customer',
        time: '08:10 AM',
        text: 'Can I export responses to Google Sheets automatically?',
      },
      {
        id: 'm2',
        author: 'agent',
        time: '08:14 AM',
        text: 'Yes. Connect Google Sheets under Integrations and pick the form. Let me know if the sync does not start.',
      },
    ],
  },
  {
    id: 'c5',
    name: 'Tom Becker',
    email: 'tom@becker.me',
    phone: '+49 30 555 0166',
    location: 'Berlin, Germany',
    plan: 'Starter',
    status: 'resolved',
    unread: false,
    ago: '1h',
    source: 'last seen 1 hour ago',
    chatId: 'ZHN630015',
    duration: '8 min 41s',
    startedOn: 'Billing',
    form: 'Newsletter signup',
    visited: [
      { label: 'Billing', duration: '4m 31 s' },
      { label: 'Account', duration: '1m 12s' },
    ],
    messages: [
      {
        id: 'm1',
        author: 'customer',
        time: 'Yesterday',
        text: 'I was charged twice for the Starter plan this month.',
      },
      {
        id: 'm2',
        author: 'agent',
        time: 'Yesterday',
        text: 'Sorry about that. The duplicate charge has been refunded and should land in 3–5 days.',
      },
      { id: 'm3', author: 'customer', time: 'Yesterday', text: 'Thanks, all sorted.' },
    ],
  },
];
