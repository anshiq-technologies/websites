// Everything frytill.com says. Only features FryTill really has today; no invented customers or numbers.
export const SITE = {
  name: 'FryTill',
  url: 'https://www.frytill.com',
  app: 'https://www.frytill.co.uk',
  email: 'support@anshiq.co.uk',
  operator: 'Anusha Jakkula trading as Anshiq Technologies',
  // ADDRESS-PENDING: the founder chooses the published business address before go-live
  address: '',
  town: 'Colchester, United Kingdom',
}

export const PLANS = [
  {
    id: 'starter', name: 'Starter', tagline: 'Run your till.', monthly: 49, tills: '1 till',
    for: 'Small vans and takeaways that need a reliable till',
    features: ['1 till (tablet or phone)', 'Fast till with your menu and photos', 'Cash and card sales recording', 'Works offline, syncs when back online', 'Waiting list, collection times, cooking alarms', 'Receipt printing', 'End of Day and sales history', 'Owner PIN area', 'Standard remote support'],
  },
  {
    id: 'standard', name: 'Business', tagline: 'Take orders online.', monthly: 69, tills: 'Up to 3 tills', popular: true,
    for: 'Shops and vans taking online collection orders',
    features: ['Up to 3 tills, synced in about a second', 'Everything in Starter', 'Your own online ordering page', 'Order link and QR code poster', 'Online orders straight to the till', 'WhatsApp quick replies and order link', 'No commission on online orders'],
  },
  {
    id: 'pro', name: 'Professional', tagline: 'Manage your whole business.', monthly: 89, tills: 'Unlimited tills',
    for: 'Busy shops running till, kitchen and phone together',
    features: ['Unlimited tills', 'Everything in Business', 'Kitchen screen with cook-now totals', 'Business phone Inbox: calls, texts and WhatsApp on the till', 'Reports, VAT and accountant spreadsheet', 'Customers list with order history', 'Busy-night forecast from your own sales', 'Priority support'],
  },
]

export const ALL_PLANS = [
  ['Store', 'Free set-up', 'We add your menu, prices and photos for you.'],
  ['BadgePercent', 'No commission', 'A flat monthly fee. We never take a cut of your orders.'],
  ['CalendarX', 'No contract', 'Monthly rolling. Cancel any time.'],
  ['Gift', '14-day free trial', 'Every feature, no card needed.'],
]

export const FEATURES = [
  { icon: 'ReceiptText', emoji: '🧾', name: 'Fast till', text: 'Big buttons, your menu with photos, choices like salt and vinegar or sauces, cash keypad or card. An order takes seconds.' },
  { icon: 'Flame', emoji: '🔥', name: 'Kitchen screen', text: 'Orders appear at the fryer with a running cook-now total, so you know how many portions to drop.' },
  { icon: 'ListOrdered', emoji: '⏱️', name: 'Waiting list in time order', text: 'Collection orders and walk-ups in one list, sorted by when each customer expects their food.' },
  { icon: 'ShoppingCart', emoji: '📱', name: 'Your own order page', text: 'Customers order for collection from your link or QR code, with your opening times, allergen information and food hygiene rating.' },
  { icon: 'MessageCircle', emoji: '💬', name: 'WhatsApp ready', text: 'Your order link and ready-made replies for WhatsApp, and customers can save their order receipt to their own chat.' },
  { icon: 'WifiOff', emoji: '📶', name: 'Works offline', text: 'No signal? Keep serving. Orders are saved on the device and sync when the connection returns.' },
  { icon: 'Printer', emoji: '🖨️', name: 'Receipt printing', text: 'Print customer receipts on small Bluetooth receipt printers: one tap in the FryTill Android app.' },
  { icon: 'LockKeyhole', emoji: '🔒', name: 'Owner area', text: 'Staff take orders; takings, reports, End of Day and settings stay behind your owner PIN.' },
  { icon: 'ChartColumn', emoji: '📊', name: 'Reports', text: 'Daily takings, card and cash, VAT, best sellers and a spreadsheet for your accountant.' },
  { icon: 'Users', emoji: '👥', name: 'Customers', text: 'Regulars and online customers in one list, with their orders. Online customer details are removed automatically after six months.' },
  { icon: 'Phone', emoji: '📞', name: 'Business phone Inbox', text: 'Calls, texts and WhatsApp messages from your business phone appear on the till, with the caller’s past orders.' },
  { icon: 'RefreshCw', emoji: '🔄', name: 'Always up to date', text: 'The Android app updates itself overnight. Every till, phone and kitchen screen stays in sync.' },
]

export const FAQS = [
  { q: 'What do I need to run FryTill?', a: 'An Android tablet or phone for the FryTill app, or any tablet, iPad, phone or computer with a web browser. A Bluetooth receipt printer is optional.' },
  { q: 'What happens if the internet goes down?', a: 'You keep taking orders. FryTill saves them on the device and syncs as soon as the connection is back. Online ordering needs a connection for new online orders to arrive.' },
  { q: 'Do customers pay online?', a: 'Not at the moment. Customers order online for collection and pay when they collect, by cash or card.' },
  { q: 'Do you take a commission on online orders?', a: 'No. Online ordering is included in the Business and Professional plans for a flat monthly fee. Every penny of every order is yours.' },
  { q: 'Which plan do I need?', a: 'Starter if you just need a reliable till. Business if you want customers to order online for collection. Professional if you also want the kitchen screen, the business phone Inbox and full reports.' },
  { q: 'Is there a contract?', a: 'No. Plans are monthly rolling and you can cancel any time.' },
  { q: 'Can my staff see the takings?', a: 'Only if you want them to. With an owner PIN set, staff can take and manage orders but can’t see money, reports or settings.' },
  { q: 'Will it work on my iPad?', a: 'Yes, in Safari or Chrome. Receipt printing on iPad goes through a printer app; one-tap printing is in the FryTill Android app.' },
  { q: 'How do I get my menu in?', a: 'We set it up for you during your free trial: items, prices, choices and photos from our library or your own.' },
  { q: 'What about my customers’ data?', a: 'Online customer details are used only for their orders and removed after six months. Data is stored in the UK and protected by your shop login.' },
  { q: 'Can I change plan later?', a: 'Yes, up or down, at any time, without reinstalling anything. Your sales history, menu and customers are always kept. Your free trial includes every feature.' },
]
