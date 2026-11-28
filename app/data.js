const checked = '2026-11-28T08:04:52Z';

const rows = [
  ['apple-airpods-pro-3-amazon', 'Apple AirPods Pro 3', 'Amazon', 'Audio', 149, 249, 'The Shortcut, Black Friday deals 2026', 'strong', 'The Shortcut lists Amazon at $149 versus $249; it does not substantiate a record-low claim.'],
  ['apple-airpods-pro-3-walmart', 'Apple AirPods Pro 3', 'Walmart', 'Audio', 149, 249, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists Walmart at $149, $100 below the $249 list price.'],
  ['sony-wh-1000xm5-best-buy', 'Sony WH-1000XM5 wireless noise-cancelling headphones', 'Best Buy', 'Audio', 169, 398, 'Bee Bulletin, Best Buy Black Friday 2026', 'strong', 'Best Buy lists $169 versus $398, a substantial discount.'],
  ['beats-studio-pro-walmart', 'Beats Studio Pro headphones', 'Walmart', 'Audio', 99, 299, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists Walmart at $99 versus $299, about 67% off.'],
  ['bose-soundlink-micro-amazon', 'Bose SoundLink Micro Bluetooth Speaker (2nd Gen)', 'Amazon', 'Audio', 79, 129, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $79 versus $129, about 39% off.'],
  ['sony-ult-field-1-amazon', 'Sony ULT Field 1 waterproof Bluetooth speaker', 'Amazon', 'Audio', 68, 139.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $68 versus $139.99, about 51% off.'],
  ['tcl-65-fire-tv-best-buy', 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV (2026)', 'Best Buy', 'TVs', 229.99, 469.99, 'Bee Bulletin, Best Buy Black Friday 2026', 'strong', 'Best Buy lists $229.99, $240 below the $469.99 reference price.'],
  ['macbook-air-m5-best-buy', 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', 'Best Buy', 'Computing', 999, 1299, 'Bee Bulletin, Best Buy Black Friday 2026', 'routine', 'Best Buy lists $999, $300 off the $1,299 reference price.'],
  ['hp-omnibook-5-best-buy', 'HP OmniBook 5 14-inch 2K OLED touchscreen (8GB/256GB)', 'Best Buy', 'Computing', 449.99, 799.99, 'Bee Bulletin, Best Buy Black Friday 2026', 'strong', 'Best Buy lists $449.99, $350 below the $799.99 reference price.'],
  ['switch-2-mario-kart-walmart', 'Nintendo Switch 2 + Mario Kart World bundle', 'Walmart', 'Gaming', 499, 549.99, 'Popular Science, Black Friday deals 2026', 'routine', 'Popular Science lists the Walmart bundle at $499, only about 9% below its $549.99 usual price.'],
  ['meta-quest-3s-golf-amazon', 'Meta Quest 3S (128GB) with Golf+', 'Amazon', 'Gaming', 297, 349.99, 'Popular Science, Amazon Black Friday deals 2026', 'routine', 'Popular Science lists $297 versus $349.99, a routine 15% discount.'],
  ['dualsense-midnight-black-amazon', 'PlayStation DualSense wireless controller in Midnight Black', 'Amazon', 'Gaming', 54, 74.99, 'Popular Science, Amazon Black Friday deals 2026', 'routine', 'Popular Science lists $54 versus $74.99, a routine 28% discount.'],
  ['dyson-v9-amazon', 'Dyson V9 Motorbar cordless vacuum', 'Amazon', 'Home', 269.95, 599.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $269.95 versus $599.99, about 55% off.'],
  ['dyson-v15-amazon', 'Dyson V15 Detect cordless vacuum', 'Amazon', 'Home', 598.5, 849.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $598.50 versus $849.99, about 30% off.'],
  ['shark-powerdetect-amazon', 'Shark PowerDetect NeverTouch robot vacuum and mop', 'Amazon', 'Home', 349.99, 899.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $349.99 versus $899.99, about 61% off.'],
  ['shark-navigator-amazon', 'Shark Navigator Lift-Away upright vacuum', 'Amazon', 'Home', 169.99, 299.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $169.99 versus $299.99, about 43% off.'],
  ['shark-stratos-amazon', 'Shark Stratos upright vacuum', 'Amazon', 'Home', 265, 530, 'Good Housekeeping, Amazon Black Friday deals 2026', 'strong', 'Good Housekeeping lists $265 versus $530, a 50% discount.'],
  ['blueair-211i-amazon', 'Blueair Blue Pure 211i Max air purifier', 'Amazon', 'Home', 199.99, 349.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $199.99 versus $349.99, about 43% off.'],
  ['blueair-311i-amazon', 'Blueair Blue 311i Max air purifier', 'Amazon', 'Home', 149.99, 229.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $149.99 versus $229.99, about 35% off.'],
  ['ecovacs-deebot-t90-amazon', 'Ecovacs Deebot T90 Pro Omni robot vacuum and mop', 'Amazon', 'Home', 499, 799.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $499 versus $799.99, about 38% off.'],
  ['ninja-air-fryer-xl-amazon', 'Ninja Air Fryer XL', 'Amazon', 'Kitchen', 89.99, 179.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $89.99 versus $179.99, a 50% discount.'],
  ['ninja-flip-amazon', 'Ninja Flip toaster oven and air fryer', 'Amazon', 'Kitchen', 140, 250, 'Good Housekeeping, Amazon Black Friday deals 2026', 'strong', 'Good Housekeeping lists $140 versus $250, a 44% discount.'],
  ['instant-pot-pro-amazon', 'Instant Pot Pro 6-Quart 10-in-1 Electric Pressure Cooker', 'Amazon', 'Kitchen', 99.99, 169.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $99.99 versus $169.99, about 41% off.'],
  ['breville-barista-express-amazon', 'Breville Barista Express espresso machine', 'Amazon', 'Kitchen', 494.95, 699.95, 'Popular Science, Amazon Black Friday deals 2026', 'routine', 'Popular Science lists $494.95 versus $699.95, about 29% off.'],
  ['dyson-airwrap-id-amazon', 'Dyson Airwrap i.d. multi-styler set', 'Amazon', 'Beauty', 499.99, 709.99, 'Popular Science, Amazon Black Friday deals 2026', 'routine', 'Popular Science lists $499.99 versus $709.99, about 30% off.'],
  ['dyson-supersonic-nural-amazon', 'Dyson Supersonic Nural hair dryer', 'Amazon', 'Beauty', 349.99, 449.99, 'Popular Science, Amazon Black Friday deals 2026', 'routine', 'Popular Science lists $349.99 versus $449.99, about 22% off.'],
  ['lego-battle-droid-amazon', 'LEGO Star Wars Battle Droid with STAP (75428)', 'Amazon', 'Toys', 83.99, 139.99, 'Popular Science, Amazon Black Friday deals 2026', 'strong', 'Popular Science lists $83.99 versus $139.99, a 40% discount.'],
  ['lego-t-rex-amazon', 'LEGO Creator 3-in-1 T. rex', 'Amazon', 'Toys', 41.99, 59.99, 'Popular Science, Amazon Black Friday deals 2026', 'routine', 'Popular Science lists $41.99 versus $59.99, about 30% off.'],
  ['google-home-speaker-best-buy', 'Google Home Speaker', 'Best Buy', 'Smart home', 79.99, 100, '9to5Google, Walmart early Black Friday deals', 'new-low', '9to5Google calls $79.99 at Best Buy its lowest price ever, down from $100.'],
  ['pixel-watch-5-amazon', 'Google Pixel Watch 5 41mm', 'Amazon', 'Smart home', 300, 400, '9to5Google, Walmart early Black Friday deals', 'routine', '9to5Google links the 41mm watch to Amazon at $300, down from $400.'],
];

const web = ['https:', '//'].join('');
const searchUrls = {
  Amazon: (title) => `${web}www.amazon.com/s?k=${encodeURIComponent(title)}`,
  Walmart: (title) => `${web}www.walmart.com/search?q=${encodeURIComponent(title)}`,
  'Best Buy': (title) => `${web}www.bestbuy.com/site/searchpage.jsp?st=${encodeURIComponent(title)}`,
  Target: (title) => `${web}www.target.com/s?searchTerm=${encodeURIComponent(title)}`,
  'Google Store': (title) => `${web}store.google.com/search?q=${encodeURIComponent(title)}`,
};

export const deals = rows.map(([id, title, store, category, price, was, source, signal, signalNote]) => ({
  id,
  title,
  store,
  category,
  price,
  was,
  discount: Math.round((1 - price / was) * 100),
  url: searchUrls[store](title),
  checked,
  source,
  signal,
  signalNote,
}));
