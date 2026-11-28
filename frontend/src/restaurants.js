const photo = (fileName) => `${process.env.PUBLIC_URL}/${fileName}.jpg`;

// Fictional restaurants, menus, ratings, and distances for the template.
const restaurants = [
  {
    id: 1, name: 'The Gourmet Kitchen', cuisine: 'Italian', rating: 4.5,
    distance: 1.2, price: '$$', address: 'Market Row', image: photo('pizza'),
    imageAlt: 'Margherita pizza topped with tomatoes, mozzarella, and basil',
    menuHighlights: ['Pasta Carbonara', 'Margherita Pizza', 'Tiramisu'],
  },
  {
    id: 2, name: 'Sushi Paradise', cuisine: 'Japanese', rating: 4.7,
    distance: 0.8, price: '$$$', address: 'Riverside Walk', image: photo('sushi'),
    imageAlt: 'Assorted sushi rolls with sesame seeds and roe on a plate',
    menuHighlights: ['Salmon Sashimi', 'California Roll', 'Miso Soup'],
  },
  {
    id: 3, name: 'Taco Fiesta', cuisine: 'Mexican', rating: 4.3,
    distance: 2.1, price: '$', address: 'Old Depot', image: photo('tacos'),
    imageAlt: 'Fish tacos with herbs, lime wedges, and sauce on a wooden board',
    menuHighlights: ['Fish Tacos', 'Guacamole', 'Churros'],
  },
  {
    id: 4, name: 'Burger Haven', cuisine: 'American', rating: 4.4,
    distance: 1.5, price: '$$', address: 'Station Square', image: photo('burger'),
    imageAlt: 'Hands holding a grilled hamburger above a plate',
    menuHighlights: ['Classic Burger', 'Sweet Potato Fries', 'Milkshake'],
  },
  {
    id: 5, name: 'Spice Route', cuisine: 'Indian', rating: 4.6,
    distance: 1.9, price: '$$', address: 'Copper Lane', image: photo('butter-chicken'),
    imageAlt: 'Butter chicken with naan, rice, and spices',
    menuHighlights: ['Butter Chicken', 'Garlic Naan', 'Samosas'],
  },
  {
    id: 6, name: 'Lantern Noodle House', cuisine: 'Vietnamese', rating: 4.8,
    distance: 1.1, price: '$$', address: 'Garden Quarter', image: photo('pho'),
    imageAlt: 'Vietnamese pho with beef, noodles, and fresh herbs in a stone bowl',
    menuHighlights: ['Beef Pho', 'Summer Rolls', 'Iced Coffee'],
  },
  {
    id: 7, name: 'Cedar & Chickpea', cuisine: 'Levantine', rating: 4.5,
    distance: 2.4, price: '$$', address: 'Crescent Market', image: photo('falafel'),
    imageAlt: 'Falafel, hummus, and fresh vegetables on a blue plate',
    menuHighlights: ['Falafel Plate', 'Hummus', 'Tabbouleh'],
  },
];

export default restaurants;
