import { MenuItem } from '@/types';

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: '1',
    name: 'Caesar Salad',
    description: 'Fresh romaine lettuce with parmesan cheese and croutons',
    price: 12.99,
    category: 'appetizer',
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500',
  },
  {
    id: '2',
    name: 'Bruschetta',
    description: 'Grilled bread with tomatoes, garlic, and basil',
    price: 9.99,
    category: 'appetizer',
    image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=500',
  },
  {
    id: '3',
    name: 'French Onion Soup',
    description: 'Classic soup with caramelized onions and melted cheese',
    price: 11.99,
    category: 'appetizer',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500',
  },
  // Main Courses
  {
    id: '4',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with lemon butter sauce',
    price: 28.99,
    category: 'main',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?w=500',
  },
  {
    id: '5',
    name: 'Beef Tenderloin',
    description: 'Premium cut beef with red wine reduction',
    price: 42.99,
    category: 'main',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=500',
  },
  {
    id: '6',
    name: 'Pasta Carbonara',
    description: 'Creamy pasta with pancetta and parmesan',
    price: 22.99,
    category: 'main',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500',
  },
  {
    id: '7',
    name: 'Margherita Pizza',
    description: 'Wood-fired pizza with fresh mozzarella and basil',
    price: 18.99,
    category: 'main',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500',
  },
  // Desserts
  {
    id: '8',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee and mascarpone',
    price: 8.99,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
  },
  {
    id: '9',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center',
    price: 9.99,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500',
  },
  {
    id: '10',
    name: 'Crème Brûlée',
    description: 'Vanilla custard with caramelized sugar crust',
    price: 10.99,
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=500',
  },
  // Drinks
  {
    id: '11',
    name: 'Red Wine',
    description: 'Premium selection of red wines',
    price: 12.00,
    category: 'drink',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=500',
  },
  {
    id: '12',
    name: 'Fresh Juice',
    description: 'Freshly squeezed orange or apple juice',
    price: 6.99,
    category: 'drink',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500',
  },
];
