import type {
  FarmerProfile, Product, SurplusListing, Review, Order, Notification, Complaint, User, DeliveryProfile,
} from '@/types';

const img = (id: string) => `/images/pexels-${id}.jpg`;

export const HERO_IMAGES = {
  hero: img('8220089'),
  terrace: img('41008384'),
  aerial: img('20434884'),
  cta: img('26845316'),
};

export const FARMER_PHOTOS = {
  ram: img('26772291'),
  sita: img('26845316'),
  hari: img('6102872'),
  maya: img('38277321'),
  kiran: img('8369485'),
  pema: img('40509515'),
  dhan: img('10444827'),
  sunita: img('26845316'),
  kumar: img('41198925'),
};

const now = new Date();
const daysAgo = (n: number) => new Date(now.getTime() - n * 86400000).toISOString();
const daysAhead = (n: number) => new Date(now.getTime() + n * 86400000).toISOString();

export const FARMERS: FarmerProfile[] = [
  {
    id: 'f1', name: 'Ram Bahadur Tamang', email: 'ram@greenvalley.com.np', phone: '9841234567', role: 'farmer',
    status: 'active', createdAt: daysAgo(400), farmName: 'Green Valley Farms', farmDescription:
    'Family-run vegetable farm in the hills of Kakani, famous for fresh strawberries and seasonal vegetables grown without chemical pesticides.',
    province: 'Bagmati Province', district: 'Nuwakot', municipality: 'Kakani Municipality', ward: 5,
    verified: true, rating: 4.8, reviewCount: 132, totalSales: 1284000, joinedAt: daysAgo(400),
    lat: 27.9609, lng: 85.2715, avatarUrl: FARMER_PHOTOS.ram,
  },
  {
    id: 'f2', name: 'Sita Gurung', email: 'sita@himalayanorganic.com.np', phone: '9856023451', role: 'farmer',
    status: 'active', createdAt: daysAgo(350), farmName: 'Himalayan Organic Farm', farmDescription:
    'Certified organic farm near Phewa Lake, Pokhara. We grow organic vegetables, trout fish and herbs using sustainable methods.',
    province: 'Gandaki Province', district: 'Kaski', municipality: 'Pokhara Metropolitan City', ward: 23,
    verified: true, rating: 4.9, reviewCount: 208, totalSales: 2140000, joinedAt: daysAgo(350),
    lat: 28.2096, lng: 83.9856, avatarUrl: FARMER_PHOTOS.sita,
  },
  {
    id: 'f3', name: 'Hari Prasad Sharma', email: 'hari@sharmafarm.com.np', phone: '9812340981', role: 'farmer',
    status: 'active', createdAt: daysAgo(300), farmName: 'Sharma Family Farm', farmDescription:
    'Mixed farming along the Rapti river in Chitwan – vegetables, mustard, dairy and pulses.',
    province: 'Bagmati Province', district: 'Chitwan', municipality: 'Bharatpur Metropolitan City', ward: 9,
    verified: true, rating: 4.6, reviewCount: 87, totalSales: 845000, joinedAt: daysAgo(300),
    lat: 27.6867, lng: 84.4281, avatarUrl: FARMER_PHOTOS.hari,
  },
  {
    id: 'f4', name: 'Maya Chaudhary', email: 'maya@teraifresh.com.np', phone: '9845671230', role: 'farmer',
    status: 'active', createdAt: daysAgo(260), farmName: 'Terai Fresh Farms', farmDescription:
    'Large-scale grain and mustard producer in the fertile Terai plains of Dang.',
    province: 'Lumbini Province', district: 'Dang', municipality: 'Ghorahi Sub-Metropolitan City', ward: 3,
    verified: true, rating: 4.5, reviewCount: 64, totalSales: 1560000, joinedAt: daysAgo(260),
    lat: 28.2116, lng: 82.3181, avatarUrl: FARMER_PHOTOS.maya,
  },
  {
    id: 'f5', name: 'Kiran Rai', email: 'kiran@raihillfarm.com.np', phone: '9801234567', role: 'farmer',
    status: 'active', createdAt: daysAgo(220), farmName: 'Rai Hill Farm', farmDescription:
    'Hill farm in Dhankuta known for cardamom, ginger and citrus grown on terraced slopes.',
    province: 'Koshi Province', district: 'Dhankuta', municipality: 'Dhankuta Municipality', ward: 7,
    verified: true, rating: 4.7, reviewCount: 95, totalSales: 980000, joinedAt: daysAgo(220),
    lat: 26.9828, lng: 87.3352, avatarUrl: FARMER_PHOTOS.kiran,
  },
  {
    id: 'f6', name: 'Pema Dolma Sherpa', email: 'pema@sherpaorchard.com.np', phone: '9849612345', role: 'farmer',
    status: 'active', createdAt: daysAgo(190), farmName: 'Sherpa Apple Orchard', farmDescription:
    'High-altitude apple orchard in the Annapurna rain shadow. Crisp mountain apples, apricots and walnuts.',
    province: 'Gandaki Province', district: 'Mustang', municipality: 'Gharapjhong Rural Municipality', ward: 2,
    verified: true, rating: 4.9, reviewCount: 156, totalSales: 1720000, joinedAt: daysAgo(190),
    lat: 28.6562, lng: 83.7203, avatarUrl: FARMER_PHOTOS.pema,
  },
  {
    id: 'f7', name: 'Dhan Bahadur Rokaya', email: 'dhan@karnalihighlands.com.np', phone: '9811145678', role: 'farmer',
    status: 'pending', createdAt: daysAgo(12), farmName: 'Karnali Highlands Farm', farmDescription:
    'Traditional highland farm growing Jumli marsi rice, beans and potatoes above 2,000 metres.',
    province: 'Karnali Province', district: 'Jumla', municipality: 'Chandannath Municipality', ward: 4,
    verified: false, rating: 0, reviewCount: 0, totalSales: 0, joinedAt: daysAgo(12),
    lat: 29.2732, lng: 82.1853, idDocument: 'citizenship-jumla-74234.jpg',
  },
  {
    id: 'f8', name: 'Sunita Yadav', email: 'sunita@madheshagro.com.np', phone: '9844412390', role: 'farmer',
    status: 'active', createdAt: daysAgo(150), farmName: 'Madhesh Agro Farm', farmDescription:
    'Mango orchards, banana plantations and fish ponds in the Terai of Dhanusha.',
    province: 'Madhesh Province', district: 'Dhanusha', municipality: 'Janakpurdham Sub-Metropolitan City', ward: 11,
    verified: true, rating: 4.4, reviewCount: 71, totalSales: 1100000, joinedAt: daysAgo(150),
    lat: 26.7288, lng: 85.9266, avatarUrl: FARMER_PHOTOS.sunita,
  },
  {
    id: 'f9', name: 'Kumar Shrestha', email: 'kumar@trishulidairy.com.np', phone: '9851056789', role: 'farmer',
    status: 'active', createdAt: daysAgo(180), farmName: 'Trishuli Poultry & Dairy', farmDescription:
    'Free-range poultry and pure cow dairy along the Trishuli river in Dhading.',
    province: 'Bagmati Province', district: 'Dhading', municipality: 'Nilkantha Municipality', ward: 6,
    verified: true, rating: 4.6, reviewCount: 118, totalSales: 1340000, joinedAt: daysAgo(180),
    lat: 27.8826, lng: 84.9164, avatarUrl: FARMER_PHOTOS.kumar,
  },
];

const P = (
  id: string, name: string, farmerId: string, category: string, price: number,
  unit: Product['unit'], stock: number, images: string[], description: string,
  opts: Partial<Product> = {}
): Product => {
  const farmer = FARMERS.find((f) => f.id === farmerId)!;
  return {
    id, name, farmerId, farmerName: farmer.name, farmName: farmer.farmName, category,
    description, price, unit, stock, images,
    province: farmer.province, district: farmer.district, municipality: farmer.municipality,
    rating: opts.rating ?? 4.5, reviewCount: opts.reviewCount ?? 12, featured: opts.featured ?? false,
    bestseller: opts.bestseller ?? false, organic: opts.organic ?? false, status: opts.status ?? 'approved',
    createdAt: daysAgo(10), subcategory: opts.subcategory, harvestDate: opts.harvestDate,
  };
};

export const PRODUCTS: Product[] = [
  // Vegetables
  P('p01', 'Fresh Tomatoes', 'f1', 'vegetables', 85, 'kg', 320, [img('33499935'), img('36747858')],
    'Juicy red tomatoes grown on trellises in Kakani hills. Harvested fresh every morning and packed the same day.', { rating: 4.7, reviewCount: 64, bestseller: true, featured: true, harvestDate: daysAgo(1) }),
  P('p02', 'Red Potatoes', 'f3', 'vegetables', 75, 'kg', 1400, [img('35873595'), img('2255800')],
    'Firm red potatoes from the loamy soils of Chitwan. Great for curries, fries and storage.', { rating: 4.5, reviewCount: 48, bestseller: true, harvestDate: daysAgo(3) }),
  P('p03', 'Red Onions', 'f4', 'vegetables', 95, 'kg', 900, [img('38088072'), img('33256563')],
    'Well-cured red onions with strong flavour and long shelf life, grown in Dang.', { rating: 4.3, reviewCount: 30, bestseller: true, harvestDate: daysAgo(5) }),
  P('p04', 'Cauliflower', 'f1', 'vegetables', 70, 'kg', 210, [img('38571520'), img('7572005')],
    'Tight white curds of winter cauliflower from the Kathmandu valley rim farms.', { rating: 4.6, reviewCount: 27, harvestDate: daysAgo(1) }),
  P('p05', 'Green Cabbage', 'f3', 'vegetables', 55, 'kg', 380, [img('41283383'), img('6316537')],
    'Compact, crisp cabbages – perfect for coleslaw, curry and thukpa.', { rating: 4.4, reviewCount: 22, harvestDate: daysAgo(2) }),
  P('p06', 'Organic Spinach (Palungo)', 'f2', 'vegetables', 60, 'kg', 90, [img('38571502'), img('6824475')],
    'Tender organic spinach leaves picked before sunrise. Cook or blend into smoothies the same day.', { rating: 4.8, reviewCount: 35, organic: true, harvestDate: daysAgo(0) }),
  P('p07', 'Carrots', 'f1', 'vegetables', 90, 'kg', 260, [img('2914749'), img('6631952')],
    'Sweet, crunchy carrots grown in the cool climate of Nuwakot.', { rating: 4.6, reviewCount: 41, harvestDate: daysAgo(2) }),
  P('p08', 'Green Chillies (Khursani)', 'f5', 'vegetables', 180, 'kg', 120, [img('10899475'), img('12955689')],
    'Fiery hill chillies – a must for every Nepali kitchen. Packed in 250g portions on request.', { rating: 4.5, reviewCount: 19, harvestDate: daysAgo(1) }),
  // Fruits
  P('p09', 'Mountain Apples (Red Delicious)', 'f6', 'fruits', 220, 'kg', 500, [img('28833536'), img('40509515')],
    'Crisp, sweet Red Delicious apples from high-altitude orchards in Mustang, packed in padded boxes.', { rating: 4.9, reviewCount: 88, bestseller: true, featured: true, harvestDate: daysAgo(4) }),
  P('p10', 'Bananas (Malbhog)', 'f8', 'fruits', 140, 'dozen', 160, [img('30543146'), img('20233144')],
    'Aromatic Malbhog bananas ripened naturally without carbide, from Janakpurdham.', { rating: 4.5, reviewCount: 52, bestseller: true, harvestDate: daysAgo(1) }),
  P('p11', 'Oranges (Suntala)', 'f5', 'fruits', 160, 'kg', 340, [img('18452311'), img('32486612')],
    'Juicy hill oranges from the terraced groves of Dhankuta.', { rating: 4.7, reviewCount: 45, featured: true, harvestDate: daysAgo(2) }),
  P('p12', 'Mangoes (Maldah)', 'f8', 'fruits', 190, 'kg', 280, [img('37816783'), img('16038612')],
    'Sweet and fibreless Maldah mangoes from our 40-year-old orchard in Dhanusha.', { rating: 4.6, reviewCount: 61, featured: true, harvestDate: daysAgo(1) }),
  // Grains & Cereals
  P('p13', 'Local Rice (Mansuli)', 'f3', 'grains', 120, 'kg', 1800, [img('31555431'), img('36346840')],
    'Aromatic Mansuli rice milled at our own mill in Chitwan. Stone-free and freshly milled.', { rating: 4.6, reviewCount: 73, bestseller: true }),
  P('p14', 'Basmati Rice', 'f4', 'grains', 190, 'kg', 1200, [img('7421207'), img('7851798')],
    'Long-grain fragrant basmati from the Terai plains – ideal for pulao and biryani.', { rating: 4.7, reviewCount: 56, featured: true }),
  P('p15', 'Maize (Makai)', 'f4', 'grains', 65, 'kg', 2100, [img('34623758'), img('9608913')],
    'Sun-dried maize, great for roasting, flour (makai ko pitho) and animal feed.', { rating: 4.3, reviewCount: 25 }),
  P('p16', 'Millet (Kodo)', 'f7', 'grains', 110, 'kg', 480, [img('8108169')],
    'Nutritious finger millet from the highlands of Jumla – perfect for kodo ko roti and dhido.', { rating: 4.8, reviewCount: 18, organic: true, status: 'pending' }),
  P('p17', 'Mustard Seeds (Rayo)', 'f4', 'grains', 135, 'kg', 700, [img('30684596'), img('32069844')],
    'Golden mustard seeds from our Dang fields – pressed locally into pure mustard oil.', { rating: 4.5, reviewCount: 21, harvestDate: daysAgo(30) }),
  // Rice & Pulses
  P('p18', 'Red Lentils (Musuro Dal)', 'f3', 'pulses', 165, 'kg', 600, [img('34940647')],
    'Quick-cooking musuro dal, cleaned and graded by hand.', { rating: 4.5, reviewCount: 39, bestseller: true }),
  P('p19', 'Brown Lentils (Rahar Dal)', 'f4', 'pulses', 210, 'kg', 450, [img('6086414')],
    'Unpolished rahar dal with rich flavour, grown rotationally with mustard.', { rating: 4.4, reviewCount: 28 }),
  P('p20', 'Green Gram (Mung Dal)', 'f7', 'pulses', 230, 'kg', 300, [img('36021103')],
    'Highland mung beans – sprout them or cook a healing bowl of mung dal.', { rating: 4.6, reviewCount: 14, organic: true }),
  // Dairy
  P('p21', 'Fresh Cow Milk', 'f9', 'dairy', 65, 'litre', 200, [img('5946755'), img('18258533')],
    'Morning-milked cow milk, chilled immediately and delivered within 24 hours. Nothing added, nothing removed.', { rating: 4.7, reviewCount: 96, bestseller: true, featured: true }),
  P('p22', 'Paneer', 'f9', 'dairy', 550, 'kg', 60, [img('11281296'), img('37907507')],
    'Soft, springy paneer made from farm milk the same morning.', { rating: 4.6, reviewCount: 44 }),
  P('p23', 'Curd (Dahi)', 'f9', 'dairy', 120, 'kg', 80, [img('37907507')],
    'Thick set curd in traditional clay pots – the taste of matthews and mitho dahi.', { rating: 4.5, reviewCount: 38 }),
  P('p24', 'Pure Ghee', 'f4', 'dairy', 1450, 'litre', 40, [img('12426032'), img('20689436')],
    'Hand-churned ghee from indigenous cow milk, slow-cooked in copper vessels.', { rating: 4.8, reviewCount: 52, featured: true }),
  // Meat & Poultry
  P('p25', 'Free-Range Chicken (Kalo Kukhura)', 'f9', 'meat', 520, 'kg', 90, [img('41198925')],
    'Slow-grown free-range chicken, processed only after your order is placed.', { rating: 4.6, reviewCount: 67, bestseller: true }),
  P('p26', 'Farm Eggs', 'f9', 'meat', 320, 'dozen', 150, [img('4397062'), img('7558431')],
    'Brown eggs from hens raised on grain and greens – deep orange yolks.', { rating: 4.7, reviewCount: 83, bestseller: true }),
  P('p27', 'Country Hen (Local Kukhura)', 'f9', 'meat', 780, 'kg', 45, [img('19972937')],
    'True desi chicken with firm, flavourful meat – ideal for kalo jhol.', { rating: 4.8, reviewCount: 31 }),
  // Fish
  P('p28', 'Rainbow Trout', 'f2', 'fish', 950, 'kg', 70, [img('28575465'), img('13020526')],
    'Swimming-fresh trout from cold spring-fed ponds near Pokhara, cleaned on request.', { rating: 4.8, reviewCount: 57, featured: true }),
  P('p29', 'Rohu Fish (Rahu Machha)', 'f8', 'fish', 420, 'kg', 160, [img('12954698')],
    'Fresh pond rohu harvested to order from our Janakpurdham fish ponds.', { rating: 4.3, reviewCount: 24 }),
  // Spices & Herbs
  P('p30', 'Fresh Ginger (Aduwa)', 'f5', 'spices', 130, 'kg', 400, [img('10112136'), img('41545871')],
    'Plump, fibre-free hill ginger prized for its aroma – also available dried.', { rating: 4.7, reviewCount: 42, bestseller: true, harvestDate: daysAgo(3) }),
  P('p31', 'Turmeric Powder (Besar)', 'f3', 'spices', 260, 'kg', 220, [img('6220710'), img('7988009')],
    'Stone-ground turmeric with high curcumin content, nothing but pure root.', { rating: 4.6, reviewCount: 29, organic: true }),
  P('p32', 'Green Cardamom (Alaichi)', 'f5', 'spices', 2400, 'kg', 85, [img('6086300'), img('8217944')],
    'Premium Dhankuta cardamom – plump pods, intense aroma. Nepal’s green gold.', { rating: 4.9, reviewCount: 37, featured: true }),
  P('p33', 'Fresh Turmeric Root', 'f5', 'spices', 120, 'kg', 150, [img('7988009'), img('7988019')],
    'Freshly dug turmeric rhizomes for tea, curry paste and home remedies.', { rating: 4.5, reviewCount: 16, harvestDate: daysAgo(2) }),
  // Organic
  P('p34', 'Organic Tomatoes', 'f2', 'organic', 130, 'kg', 140, [img('39815348'), img('37085352')],
    'Certified organic tomatoes grown in composted beds under integrated pest management.', { rating: 4.7, reviewCount: 33, organic: true }),
  P('p35', 'Marsi Rice (Jumli)', 'f7', 'organic', 320, 'kg', 350, [img('34567037')],
    'The famous aromatic marsi rice of Jumla, grown above 2,400 m. A festival gift of honour.', { rating: 4.9, reviewCount: 26, organic: true, featured: true, status: 'pending' }),
  P('p36', 'Organic Spinach (Palungo)', 'f2', 'organic', 75, 'kg', 70, [img('2325843')],
    'Baby spinach harvested young – sweeter and more tender than mature leaves.', { rating: 4.6, reviewCount: 21, organic: true }),
  // Honey & Natural
  P('p37', 'Wild Honey (Chiuri)', 'f5', 'honey', 1250, 'litre', 55, [img('4921856')],
    'Wild forest honey collected from chiuri blossoms by hill beekeepers.', { rating: 4.8, reviewCount: 48, featured: true }),
  P('p38', 'Raw Forest Honey', 'f7', 'honey', 950, 'litre', 65, [img('13246534')],
    'Unheated, unfiltered honey from the Karnali highlands – crystallises naturally.', { rating: 4.7, reviewCount: 23, organic: true }),
  // Seeds & Saplings
  P('p39', 'Tomato Seedlings', 'f1', 'seeds', 15, 'piece', 2000, [img('31113012')],
    'Healthy, hardened tomato seedlings ready for transplanting. Minimum order 20 seedlings.', { rating: 4.4, reviewCount: 17 }),
  P('p40', 'Vegetable Seedling Trays', 'f2', 'seeds', 350, 'packet', 90, [img('7728015'), img('7728025')],
    'Mixed trays of cabbage, cauliflower and chilli seedlings – 52 pots per tray.', { rating: 4.5, reviewCount: 12 }),
  P('p41', 'Fruit Saplings (Apple & Apricot)', 'f6', 'seeds', 480, 'piece', 150, [img('7728025')],
    'Grafted apple and apricot saplings suited to mid and high hills, from our own nursery.', { rating: 4.6, reviewCount: 20 }),
  // Agricultural Supplies
  P('p42', 'Garden Hoe (Kodalo)', 'f3', 'supplies', 650, 'piece', 35, [img('30790235')],
    'Hand-forged hoe with hardwood handle from local blacksmiths.', { rating: 4.3, reviewCount: 9 }),
  P('p43', 'Field Shovel', 'f3', 'supplies', 720, 'piece', 28, [img('36519070')],
    'Sturdy long-blade shovel for farm and construction use.', { rating: 4.2, reviewCount: 7 }),
  // More regional favourites for a fuller, believable demo marketplace
  P('p44', 'Ilam First-Flush Tea', 'f5', 'spices', 680, 'packet', 42, [img('6086300')],
    'Fragrant spring tea from small highland gardens in Ilam. Carefully rolled and dried in small batches.', { rating: 4.9, reviewCount: 34, featured: true, organic: true }),
  P('p45', 'Fresh Cucumbers', 'f2', 'vegetables', 80, 'kg', 180, [img('41283383')],
    'Crisp cucumbers picked young from the cool lakeside fields near Pokhara.', { rating: 4.6, reviewCount: 19, bestseller: true, harvestDate: daysAgo(0) }),
  P('p46', 'Finger Millet Flour (Kodo Pitho)', 'f3', 'grains', 180, 'kg', 240, [img('8108169')],
    'Stone-milled finger millet flour for dhido, roti and warming family meals.', { rating: 4.8, reviewCount: 28, organic: true }),
  P('p47', 'Dalle Khursani Chillies', 'f5', 'spices', 340, 'kg', 75, [img('10899475')],
    'Small, fiery red chillies from the eastern hills, sun-dried in the village.', { rating: 4.8, reviewCount: 23, featured: true }),
  P('p48', 'Fresh Buffalo Milk', 'f9', 'dairy', 90, 'litre', 110, [img('5946755')],
    'Rich buffalo milk from a small dairy near the Trishuli river, chilled after morning milking.', { rating: 4.6, reviewCount: 36, bestseller: true, harvestDate: daysAgo(0) }),
  P('p49', 'Black Soybeans (Bhatmas)', 'f4', 'pulses', 220, 'kg', 165, [img('36021103')],
    'Protein-rich black soybeans grown in rotation with mustard in the Dang plains.', { rating: 4.5, reviewCount: 18 }),
  P('p50', 'Sweet Guavas', 'f8', 'fruits', 130, 'kg', 210, [img('18452311')],
    'Aromatic pink guavas from Janakpurdham orchards, picked as they ripen on the branch.', { rating: 4.6, reviewCount: 27, bestseller: true, harvestDate: daysAgo(1) }),
  P('p51', 'Fresh Lemons (Nibuwa)', 'f5', 'fruits', 170, 'kg', 125, [img('32486612')],
    'Bright, juicy hill lemons for tea, achar and everyday cooking.', { rating: 4.5, reviewCount: 16, harvestDate: daysAgo(1) }),
  P('p52', 'Farm-Grown Garlic', 'f3', 'vegetables', 260, 'kg', 95, [img('38088072')],
    'Strongly aromatic garlic bulbs cured and braided by the farm team.', { rating: 4.7, reviewCount: 31, organic: true }),
  P('p53', 'Fresh Mustard Greens (Rayo Saag)', 'f4', 'vegetables', 55, 'kg', 150, [img('30684596')],
    'Tender mustard leaves harvested before sunrise for saag, tarkari or homemade gundruk.', { rating: 4.7, reviewCount: 22, harvestDate: daysAgo(0) }),
];

const CUSTOMER_DEMO: User = {
  id: 'c1', name: 'Anjali Karki', email: 'anjali@example.com', phone: '9841000111', role: 'customer',
  status: 'active', createdAt: daysAgo(90),
};

export const DEMO_CUSTOMER = CUSTOMER_DEMO;

export const ADDRESSES = [
  {
    id: 'a1', label: 'Home', fullName: 'Anjali Karki', phone: '9841000111',
    province: 'Bagmati Province', district: 'Kathmandu', municipality: 'Kathmandu Metropolitan City',
    ward: 10, street: 'Baluwatar, near Gairidhara chowk', isDefault: true,
  },
  {
    id: 'a2', label: 'Office', fullName: 'Anjali Karki', phone: '9841000111',
    province: 'Bagmati Province', district: 'Lalitpur', municipality: 'Lalitpur Metropolitan City',
    ward: 3, street: 'Pulchowk, opposite engineering campus', isDefault: false,
  },
];

export const SURPLUS_LISTINGS: SurplusListing[] = [
  {
    id: 's1', productName: 'Tomatoes (Grade B)', farmerId: 'f1', farmerName: 'Ram Bahadur Tamang', farmName: 'Green Valley Farms',
    images: [img('36747858')], category: 'vegetables',
    description: 'Ripe tomatoes with minor blemishes – perfect for sauce, pickle (achar) or immediate cooking. Surplus from peak harvest.',
    quantity: 120, unit: 'kg', originalPrice: 85, discountedPrice: 55, deadline: daysAhead(1),
    province: 'Bagmati Province', district: 'Nuwakot', municipality: 'Kakani Municipality',
    pickupAvailable: true, deliveryAvailable: true, rescueBasketEligible: true, status: 'active', createdAt: daysAgo(2),
  },
  {
    id: 's2', productName: 'Spinach (Bulk Lot)', farmerId: 'f2', farmerName: 'Sita Gurung', farmName: 'Himalayan Organic Farm',
    images: [img('2325843')], category: 'vegetables',
    description: 'Over-planted organic spinach that must move fast. Sold in bulk lots of 5 kg.',
    quantity: 60, unit: 'kg', originalPrice: 60, discountedPrice: 35, deadline: daysAhead(0.5),
    province: 'Gandaki Province', district: 'Kaski', municipality: 'Pokhara Metropolitan City',
    pickupAvailable: true, deliveryAvailable: true, rescueBasketEligible: true, status: 'active', createdAt: daysAgo(1),
  },
  {
    id: 's3', productName: 'Oranges (Field Run)', farmerId: 'f5', farmerName: 'Kiran Rai', farmName: 'Rai Hill Farm',
    images: [img('32486612')], category: 'fruits',
    description: 'Unsorted oranges straight from the grove – some are slightly smaller but just as sweet.',
    quantity: 200, unit: 'kg', originalPrice: 160, discountedPrice: 110, deadline: daysAhead(2),
    province: 'Koshi Province', district: 'Dhankuta', municipality: 'Dhankuta Municipality',
    pickupAvailable: true, deliveryAvailable: false, rescueBasketEligible: true, status: 'active', createdAt: daysAgo(3),
  },
  {
    id: 's4', productName: 'Cauliflower (Surplus)', farmerId: 'f3', farmerName: 'Hari Prasad Sharma', farmName: 'Sharma Family Farm',
    images: [img('10850869')], category: 'vegetables',
    description: 'Mature cauliflower heads ready now – market price has dropped, rescue them before they bolt.',
    quantity: 90, unit: 'kg', originalPrice: 70, discountedPrice: 45, deadline: daysAhead(1.8),
    province: 'Bagmati Province', district: 'Chitwan', municipality: 'Bharatpur Metropolitan City',
    pickupAvailable: true, deliveryAvailable: true, rescueBasketEligible: true, status: 'active', createdAt: daysAgo(1),
  },
  {
    id: 's5', productName: 'Bananas (Overripe Lot)', farmerId: 'f8', farmerName: 'Sunita Yadav', farmName: 'Madhesh Agro Farm',
    images: [img('20233144')], category: 'fruits',
    description: 'Fully ripe bananas, ideal for smoothies, banana bread or jam. Discounted to move within 48 hours.',
    quantity: 80, unit: 'dozen', originalPrice: 140, discountedPrice: 90, deadline: daysAhead(1.2),
    province: 'Madhesh Province', district: 'Dhanusha', municipality: 'Janakpurdham Sub-Metropolitan City',
    pickupAvailable: true, deliveryAvailable: true, rescueBasketEligible: false, status: 'active', createdAt: daysAgo(2),
  },
  {
    id: 's6', productName: 'Green Mustard Leaves (Rayo Saag)', farmerId: 'f4', farmerName: 'Maya Chaudhary', farmName: 'Terai Fresh Farms',
    images: [img('30684596')], category: 'vegetables',
    description: 'Plough-down crop being sold as saag before field turnover. Great fresh or dried (gundruk).',
    quantity: 140, unit: 'kg', originalPrice: 50, discountedPrice: 30, deadline: daysAhead(0.7),
    province: 'Lumbini Province', district: 'Dang', municipality: 'Ghorahi Sub-Metropolitan City',
    pickupAvailable: true, deliveryAvailable: true, rescueBasketEligible: true, status: 'active', createdAt: daysAgo(1),
  },
];

const addr = ADDRESSES[0];
const item = (productId: string, qty: number) => {
  const p = PRODUCTS.find((x) => x.id === productId)!;
  return { productId: p.id, name: p.name, image: p.images[0], price: p.price, quantity: qty, unit: p.unit, farmerId: p.farmerId, farmerName: p.farmerName };
};

const H = (status: Order['status'], d: number, note?: string) => ({ status, at: daysAgo(d), note });

export const ORDERS: Order[] = [
  {
    id: 'o1', code: 'FC-2026-1042', customerId: 'c1', customerName: 'Anjali Karki', customerPhone: '9841000111',
    items: [item('p01', 3), item('p06', 2)],
    address: addr, subtotal: 375, deliveryCharge: 120, total: 495, paymentMethod: 'esewa', paymentStatus: 'paid',
    status: 'delivered', statusHistory: [
      H('confirmed', 6, 'Order placed'), H('accepted', 6, 'Accepted by Green Valley Farms'), H('preparing', 5),
      H('ready_for_pickup', 5), H('delivery_assigned', 4), H('picked_up', 4), H('out_for_delivery', 4), H('delivered', 4),
    ],
    deliveryPartnerId: 'd1', deliveryPartnerName: 'Bikash Thapa', deliveryOtp: '4821', createdAt: daysAgo(6),
  },
  {
    id: 'o2', code: 'FC-2026-1043', customerId: 'c1', customerName: 'Anjali Karki', customerPhone: '9841000111',
    items: [item('p09', 2), item('p37', 1)],
    address: addr, subtotal: 1690, deliveryCharge: 200, total: 1890, paymentMethod: 'khalti', paymentStatus: 'paid',
    status: 'out_for_delivery', statusHistory: [
      H('confirmed', 2, 'Order placed'), H('accepted', 2), H('preparing', 1), H('ready_for_pickup', 1),
      H('delivery_assigned', 0.5), H('picked_up', 0.5), H('out_for_delivery', 0.2),
    ],
    deliveryPartnerId: 'd1', deliveryPartnerName: 'Bikash Thapa', deliveryOtp: '7730', createdAt: daysAgo(2),
  },
  {
    id: 'o3', code: 'FC-2026-1044', customerId: 'c1', customerName: 'Anjali Karki', customerPhone: '9841000111',
    items: [item('p13', 5), item('p18', 2)],
    address: addr, subtotal: 930, deliveryCharge: 150, total: 1080, paymentMethod: 'cod', paymentStatus: 'unpaid',
    status: 'preparing', statusHistory: [
      H('confirmed', 1, 'Order placed'), H('accepted', 1), H('preparing', 0.5),
    ],
    createdAt: daysAgo(1),
  },
  {
    id: 'o4', code: 'FC-2026-1039', customerId: 'c1', customerName: 'Anjali Karki', customerPhone: '9841000111',
    items: [item('p21', 4), item('p26', 2)],
    address: addr, subtotal: 900, deliveryCharge: 100, total: 1000, paymentMethod: 'esewa', paymentStatus: 'paid',
    status: 'delivered', statusHistory: [
      H('confirmed', 12, 'Order placed'), H('accepted', 12), H('preparing', 11), H('ready_for_pickup', 11),
      H('delivery_assigned', 11), H('picked_up', 11), H('out_for_delivery', 11), H('delivered', 11),
    ],
    deliveryPartnerId: 'd1', deliveryPartnerName: 'Bikash Thapa', deliveryOtp: '2205', createdAt: daysAgo(12),
  },
  {
    id: 'o5', code: 'FC-2026-1037', customerId: 'c1', customerName: 'Anjali Karki', customerPhone: '9841000111',
    items: [item('p28', 1)],
    address: addr, subtotal: 950, deliveryCharge: 220, total: 1170, paymentMethod: 'khalti', paymentStatus: 'paid',
    status: 'cancelled', statusHistory: [H('confirmed', 15, 'Order placed'), H('cancelled', 15, 'Cancelled by customer – ordered by mistake')],
    cancellationReason: 'Ordered by mistake', createdAt: daysAgo(15),
  },
  {
    id: 'o6', code: 'FC-2026-1045', customerId: 'c2', customerName: 'Bikash Shrestha', customerPhone: '9802222333',
    items: [item('p30', 2), item('p32', 1)],
    address: { ...addr, id: 'a9', fullName: 'Bikash Shrestha', phone: '9802222333' },
    subtotal: 2660, deliveryCharge: 180, total: 2840, paymentMethod: 'esewa', paymentStatus: 'paid',
    status: 'ready_for_pickup', statusHistory: [
      H('confirmed', 1, 'Order placed'), H('accepted', 1), H('preparing', 0.5), H('ready_for_pickup', 0.3),
    ],
    createdAt: daysAgo(1),
  },
  {
    id: 'o7', code: 'FC-2026-1041', customerId: 'c3', customerName: 'Pratima Rai', customerPhone: '9818888999',
    items: [item('p09', 3)],
    address: { ...addr, id: 'a8', fullName: 'Pratima Rai', phone: '9818888999', district: 'Kathmandu' },
    subtotal: 660, deliveryCharge: 160, total: 820, paymentMethod: 'cod', paymentStatus: 'unpaid',
    status: 'delivery_assigned', statusHistory: [
      H('confirmed', 0.8, 'Order placed'), H('accepted', 0.8), H('preparing', 0.6), H('ready_for_pickup', 0.4), H('delivery_assigned', 0.2),
    ],
    deliveryPartnerId: 'd1', deliveryPartnerName: 'Bikash Thapa', deliveryOtp: '9914', createdAt: daysAgo(0.8),
  },
  {
    id: 'o8', code: 'FC-2026-1040', customerId: 'c4', customerName: 'Nabin Magar', customerPhone: '9857777666',
    items: [item('p02', 5), item('p05', 3)],
    address: { ...addr, id: 'a7', fullName: 'Nabin Magar', phone: '9857777666' },
    subtotal: 540, deliveryCharge: 130, total: 670, paymentMethod: 'cod', paymentStatus: 'unpaid',
    status: 'accepted', statusHistory: [H('confirmed', 0.4, 'Order placed'), H('accepted', 0.2)],
    createdAt: daysAgo(0.4),
  },
  {
    id: 'o9', code: 'FC-2026-1036', customerId: 'c1', customerName: 'Anjali Karki', customerPhone: '9841000111',
    items: [item('p14', 3), item('p24', 1)],
    address: addr, subtotal: 2020, deliveryCharge: 150, total: 2170, paymentMethod: 'esewa', paymentStatus: 'paid',
    status: 'delivered', statusHistory: [
      H('confirmed', 20, 'Order placed'), H('accepted', 20), H('preparing', 19), H('ready_for_pickup', 19),
      H('delivery_assigned', 19), H('picked_up', 19), H('out_for_delivery', 19), H('delivered', 19),
    ],
    deliveryPartnerId: 'd1', deliveryPartnerName: 'Bikash Thapa', deliveryOtp: '6102', createdAt: daysAgo(20),
  },
  {
    id: 'o10', code: 'FC-2026-1035', customerId: 'c3', customerName: 'Pratima Rai', customerPhone: '9818888999',
    items: [item('p11', 2), item('p07', 2)],
    address: { ...addr, id: 'a6', fullName: 'Pratima Rai', phone: '9818888999' },
    subtotal: 500, deliveryCharge: 140, total: 640, paymentMethod: 'khalti', paymentStatus: 'paid',
    status: 'delivered', statusHistory: [
      H('confirmed', 26, 'Order placed'), H('accepted', 26), H('preparing', 25), H('ready_for_pickup', 25),
      H('delivery_assigned', 25), H('picked_up', 25), H('out_for_delivery', 25), H('delivered', 25),
    ],
    deliveryPartnerId: 'd1', deliveryPartnerName: 'Bikash Thapa', deliveryOtp: '3388', createdAt: daysAgo(26),
  },
];

export const DELIVERY_PARTNERS: DeliveryProfile[] = [
  {
    id: 'd1', name: 'Bikash Thapa', email: 'bikash@delivery.com.np', phone: '9849123456', role: 'delivery',
    status: 'active', createdAt: daysAgo(200), vehicleType: 'motorcycle', vehicleNumber: 'BA 2 PA 4521',
    province: 'Bagmati Province', district: 'Kathmandu', municipality: 'Kathmandu Metropolitan City',
    verified: true, completedDeliveries: 342, totalEarnings: 128400, rating: 4.7,
  },
  {
    id: 'd2', name: 'Sunita Lama', email: 'sunita.lama@delivery.com.np', phone: '9812345567', role: 'delivery',
    status: 'pending', createdAt: daysAgo(6), vehicleType: 'scooter', vehicleNumber: 'BA 12 CHA 8830',
    province: 'Bagmati Province', district: 'Lalitpur', municipality: 'Godawari Municipality',
    verified: false, completedDeliveries: 0, totalEarnings: 0, rating: 0, licenceDocument: 'licence-sunita-9922.jpg',
  },
];

export const DELIVERIES = ORDERS.filter((o) => ['ready_for_pickup', 'delivery_assigned', 'picked_up', 'out_for_delivery', 'delivered'].includes(o.status));

export const REVIEWS: Review[] = [
  { id: 'r1', productId: 'p01', productName: 'Fresh Tomatoes', customerId: 'c1', customerName: 'Anjali Karki', rating: 5, comment: 'So much sweeter than the bazaar tomatoes. Arrived still smelling of the vine!', createdAt: daysAgo(3) },
  { id: 'r2', productId: 'p09', productName: 'Mountain Apples (Red Delicious)', customerId: 'c2', customerName: 'Bikash Shrestha', rating: 5, comment: 'Perfectly crisp. Best apples I have bought in Kathmandu.', createdAt: daysAgo(8) },
  { id: 'r3', productId: 'p09', productName: 'Mountain Apples (Red Delicious)', customerId: 'c3', customerName: 'Pratima Rai', rating: 4, comment: 'Great taste, though two apples had small bruises.', createdAt: daysAgo(15) },
  { id: 'r4', productId: 'p21', productName: 'Fresh Cow Milk', customerId: 'c1', customerName: 'Anjali Karki', rating: 5, comment: 'Real milk taste. The cream on top takes me back to my grandfather’s village.', createdAt: daysAgo(5) },
  { id: 'r5', productId: 'p28', productName: 'Rainbow Trout', customerId: 'c4', customerName: 'Nabin Magar', rating: 5, comment: 'Cleaned and gutted as requested, extremely fresh.', createdAt: daysAgo(10) },
  { id: 'r6', productId: 'p01', productName: 'Fresh Tomatoes', customerId: 'c4', customerName: 'Nabin Magar', rating: 4, comment: 'Good quality, delivery took a bit long.', createdAt: daysAgo(20) },
];

export const NOTIFICATIONS: Notification[] = [
  { id: 'n1', userId: 'c1', title: 'Order out for delivery', body: 'Your order FC-2026-1043 is out for delivery with Bikash Thapa. Share OTP 7730 on arrival.', read: false, createdAt: daysAgo(0.1), link: '/customer/orders' },
  { id: 'n2', userId: 'c1', title: 'Farmer accepted your order', body: 'Sharma Family Farm accepted order FC-2026-1044 and is preparing your items.', read: false, createdAt: daysAgo(1), link: '/customer/orders' },
  { id: 'n3', userId: 'c1', title: 'New Harvest Rescue deals nearby', body: 'Tomatoes at 35% off from Green Valley Farms, Kakani – ends tomorrow.', read: true, createdAt: daysAgo(2), link: '/harvest-rescue' },
  { id: 'n4', userId: 'f1', title: 'New order received', body: 'Order FC-2026-1043 from Anjali Karki – 3 kg Fresh Tomatoes, 2 kg Organic Spinach.', read: false, createdAt: daysAgo(1), link: '/farmer/orders' },
  { id: 'n5', userId: 'f1', title: 'Low stock alert', body: 'Cauliflower stock is below 50 kg.', read: false, createdAt: daysAgo(2), link: '/farmer/products' },
  { id: 'n6', userId: 'd1', title: 'New delivery assigned', body: 'Order FC-2026-1043 is ready for pickup at Green Valley Farms, Kakani.', read: false, createdAt: daysAgo(0.5), link: '/delivery/assignments' },
  { id: 'n7', userId: 'admin', title: 'Farmer verification pending', body: 'Karnali Highlands Farm (Dhan Bahadur Rokaya) submitted verification documents.', read: false, createdAt: daysAgo(12), link: '/admin/verification' },
  { id: 'n8', userId: 'admin', title: 'Product approval pending', body: '2 products are waiting for review: Millet (Kodo), Marsi Rice (Jumli).', read: false, createdAt: daysAgo(10), link: '/admin/products' },
];

export const COMPLAINTS: Complaint[] = [
  { id: 'cp1', orderCode: 'FC-2026-1035', userId: 'c3', userName: 'Pratima Rai', subject: 'Late delivery', message: 'My orange order arrived two hours after the promised window.', status: 'open', createdAt: daysAgo(24) },
  { id: 'cp2', orderCode: 'FC-2026-1036', userId: 'c1', userName: 'Anjali Karki', subject: 'Damaged packaging', message: 'One rice sack was torn on arrival, some grain spilled.', status: 'resolved', createdAt: daysAgo(19) },
];

export const MONTHLY_SALES = [
  { month: 'Jul', sales: 380000 }, { month: 'Aug', sales: 420000 }, { month: 'Sep', sales: 510000 },
  { month: 'Oct', sales: 690000 }, { month: 'Nov', sales: 610000 }, { month: 'Dec', sales: 545000 },
];
