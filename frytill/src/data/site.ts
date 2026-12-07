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

// What FryTill does for a shop, in six parts (home page): the owner's problem, what FryTill does, the result
export const REASONS = [
  { icon: 'BadgePercent', title: 'Keep every pound', text: 'Your own order page, QR code and WhatsApp link. One flat monthly price, never a cut of your orders.' },
  { icon: 'MessageCircle', title: 'Never miss an order', text: 'The FryTill assistant answers WhatsApp, texts and chat while you fry, and puts the order straight into the till.' },
  { icon: 'Clock', title: 'Spread the rush', text: 'Customers pick a collection time, today or for your next stop. The waiting list stays in the order people expect.' },
  { icon: 'Repeat', title: 'Bring them back', text: 'Meal deals, coupons, scratch to win, birthday treats and offers on WhatsApp for customers who join.' },
  { icon: 'Flame', title: 'Fry the right amount', text: 'The kitchen screen shows how many cod, haddock and chips to drop now, and a forecast from your own sales.' },
  { icon: 'ChartColumn', title: 'Close up in a minute', text: 'End of Day with takings, card and cash, VAT and best sellers. Reports and a spreadsheet for your accountant.' },
]

// A day with FryTill (home page): every day, not just one busy night
export const DAY = [
  ['11:00', 'Pre-orders come in', 'Customers order for tonight from your page or the chat. They wait on the till for later.'],
  ['2:00 pm', 'Send today\'s offer', 'A few taps sends this week\'s offer to the customers who joined your offers on WhatsApp.'],
  ['4:30 pm', 'Open for today', 'Tap Open and say where you are. Your order page goes live with your stop and times.'],
  ['5:15 pm', 'Messages answered', 'The assistant replies on WhatsApp and chat, shows the order, and the customer says YES.'],
  ['6:30 pm', 'The rush', 'The fryer sees cook-now totals. The counter sees who is next and who has paid.'],
  ['9:00 pm', 'End of Day', 'Takings in a minute. Tomorrow\'s pre-orders are already waiting.'],
]

export const FEATURES = [
  // taking orders
  { group: 'Take orders', icon: 'ReceiptText', emoji: '🧾', name: 'Fast till', text: 'Big buttons, your menu with photos, choices like salt and vinegar or sauces, cash keypad or card. An order takes seconds.' },
  { group: 'Take orders', icon: 'Flame', emoji: '🔥', name: 'Kitchen screen', text: 'Orders appear at the fryer with a running cook-now total, so you know how many portions to drop.' },
  { group: 'Take orders', icon: 'ListOrdered', emoji: '⏱️', name: 'Waiting list in time order', text: 'Collection orders and walk-ups in one list, sorted by when each customer expects their food, with cooking alarms.' },
  { group: 'Take orders', icon: 'Printer', emoji: '🖨️', name: 'Receipt printing', text: 'Print customer receipts on small Bluetooth receipt printers: one tap in the FryTill Android app.' },
  { group: 'Take orders', icon: 'WifiOff', emoji: '📶', name: 'Works offline', text: 'No signal? Keep serving. Orders are saved on the device and sync when the connection returns.' },
  // online
  { group: 'Online orders', icon: 'ShoppingCart', emoji: '📱', name: 'Your own order page', text: 'Customers order for collection from your link or QR code: menu with photos, descriptions, the 14 allergens, your times and hygiene rating.' },
  { group: 'Online orders', icon: 'CalendarClock', emoji: '📅', name: 'Pre-orders', text: 'Customers choose a time later today, or for your next stop if you switch it on. Tomorrow\'s orders wait until their day.' },
  { group: 'Online orders', icon: 'QrCode', emoji: '🔳', name: 'QR posters and stickers', text: 'Print your QR poster and counter stickers, and share your link on WhatsApp and Facebook.' },
  { group: 'Online orders', icon: 'Palette', emoji: '🎨', name: 'Page themes', text: 'Pick the look of your order page, including a chalkboard theme, with your own cover photo.' },
  // assistant
  { group: 'AI assistant', icon: 'Bot', emoji: '🤖', name: 'Order assistant', text: 'Answers customers on WhatsApp, texts and your order page chat, takes the order from your menu, and asks them to reply YES.' },
  { group: 'AI assistant', icon: 'MessagesSquare', emoji: '💬', name: 'Staff can step in', text: 'Every conversation shows on the till. Anyone can reply, and allergy questions always go to a person.' },
  { group: 'AI assistant', icon: 'Link', emoji: '🔗', name: 'Chat link for WhatsApp', text: 'Put your chat link in your WhatsApp Business away message. Customers tap it and order by chat, even when nobody checks the phone.' },
  // grow sales
  { group: 'Grow your sales', icon: 'UtensilsCrossed', emoji: '🍟', name: 'Meal deals', text: 'As many meal deals as you like. Your page asks "Make it a meal?" and works out the saving by itself.' },
  { group: 'Grow your sales', icon: 'Ticket', emoji: '🎟️', name: 'Coupons and free items', text: 'Money off or a free item, a free drink over a spend, and today\'s offer price on a chosen item.' },
  { group: 'Grow your sales', icon: 'Sparkles', emoji: '🎰', name: 'Scratch to win', text: 'After ordering online, customers can win a prize for next time. You choose the prizes and the odds.' },
  { group: 'Grow your sales', icon: 'Send', emoji: '📣', name: 'Offers on WhatsApp', text: 'Customers join your offers themselves. Send this week\'s offer in a few taps, with STOP to leave any time.' },
  { group: 'Grow your sales', icon: 'Cake', emoji: '🎂', name: 'Birthday treat and rewards', text: 'A treat in a customer\'s birthday week and a reward for joining, given at the van with one tap.' },
  { group: 'Grow your sales', icon: 'Moon', emoji: '🌙', name: 'Last fry', text: 'Near closing, take a percentage off chosen items until a time you set, so less goes to waste.' },
  // customers and business
  { group: 'Run the business', icon: 'Users', emoji: '👥', name: 'Customers', text: 'Regulars, new customers and those you haven\'t seen for a while, your own labels, notes, history, and "order their usual" in one tap.' },
  { group: 'Run the business', icon: 'Phone', emoji: '📞', name: 'Business phone Inbox', text: 'Calls, texts and WhatsApp messages from your business phone appear on the till, with the caller\'s past orders.' },
  { group: 'Run the business', icon: 'ChartColumn', emoji: '📊', name: 'Reports and End of Day', text: 'Daily takings, card and cash, VAT, best sellers and a spreadsheet for your accountant.' },
  { group: 'Run the business', icon: 'TrendingUp', emoji: '📈', name: 'Busy-night forecast', text: 'How busy tonight is likely to be, worked out from your own past sales and today\'s pre-orders.' },
  { group: 'Run the business', icon: 'LockKeyhole', emoji: '🔒', name: 'Owner area', text: 'Staff take orders; takings, reports, End of Day and settings stay behind your owner PIN.' },
  { group: 'Run the business', icon: 'RefreshCw', emoji: '🔄', name: 'Always up to date', text: 'The Android app updates itself. Every till, phone and kitchen screen stays in sync.' },
]

export const FAQS = [
  { q: 'What do I need to run FryTill?', a: 'An Android tablet or phone for the FryTill app, or any tablet, iPad, phone or computer with a web browser. A Bluetooth receipt printer is optional.' },
  { q: 'What happens if the internet goes down?', a: 'You keep taking orders. FryTill saves them on the device and syncs as soon as the connection is back. Online ordering needs a connection for new online orders to arrive.' },
  { q: 'Does the AI assistant take orders by itself?', a: 'It takes the order from your menu, shows the customer the order with the total, and only puts it in the till when they reply YES. Allergy questions, complaints and anything it is unsure about go to a person, and staff can reply from the till at any time.' },
  { q: 'What does the AI assistant cost to run?', a: 'It uses your own AI account, which typically costs a fraction of a penny per conversation. You can try it during your free trial.' },
  { q: 'Do I need an Android phone for the assistant?', a: 'Chat on your order page works with any phone. To answer WhatsApp and texts automatically, FryTill Link runs on an Android business phone. With an iPhone, put your chat link in your WhatsApp Business away message instead.' },
  { q: 'Can customers order for tomorrow?', a: 'Yes, if you switch it on. Customers can pre-order for your next planned stop, and those orders wait on the till until their day.' },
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
