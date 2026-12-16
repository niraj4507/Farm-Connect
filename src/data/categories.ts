export const CATEGORIES = [
  { id: 'vegetables', name: 'Vegetables', icon: 'Carrot', description: 'Fresh daily vegetables from local farms' },
  { id: 'fruits', name: 'Fruits', icon: 'Apple', description: 'Seasonal and organic fruits' },
  { id: 'grains', name: 'Grains & Cereals', icon: 'Wheat', description: 'Rice, maize, millet, wheat and more' },
  { id: 'pulses', name: 'Rice & Pulses', icon: 'Bean', description: 'Lentils, beans and pulses' },
  { id: 'dairy', name: 'Dairy Products', icon: 'Milk', description: 'Milk, paneer, ghee, curd' },
  { id: 'meat', name: 'Meat & Poultry', icon: 'Drumstick', description: 'Fresh chicken, meat and eggs' },
  { id: 'fish', name: 'Fish & Seafood', icon: 'Fish', description: 'Fresh fish from ponds and rivers' },
  { id: 'spices', name: 'Spices & Herbs', icon: 'Leaf', description: 'Ginger, turmeric, cardamom, coriander' },
  { id: 'organic', name: 'Organic Products', icon: 'Sprout', description: 'Certified organic produce' },
  { id: 'seeds', name: 'Seeds & Saplings', icon: 'Shrub', description: 'Seeds, saplings and plants' },
  { id: 'honey', name: 'Honey & Natural', icon: 'Hexagon', description: 'Pure honey and natural products' },
  { id: 'supplies', name: 'Agricultural Supplies', icon: 'Tractor', description: 'Farming tools and supplies' },
];

export const CATEGORY_NAME: Record<string, string> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.name])
);
