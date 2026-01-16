export interface Product {
  id: number;
  product: string;
  location: string;
  car_no: number;
  cost: number;
  sales: number;
  speed: number;
 
  status: 'High_Speed' | 'normal_speed' ;
  model: string;
  totalSold: number;
  incoming: number;
  colors: string[];
  image: string;
}

// TODO: replace data with something else? More realistic? Just using this one for visualizing - also images are random (and some not free)

export const products: Product[] = [
  {
    id: 1,
    product: 'Toyota Corolla',
    location: 'Amman',
    car_no: 2400,
    cost: 1800,
    sales: 13,
    speed: 15,
   
    status: 'High_Speed',
    model: 'ILCE-7M4',
    totalSold: 250,
    incoming: 30,
    colors: ['Black', 'Silver'],
    image:
      'https://images.pexels.com/photos/1983037/pexels-photo-1983037.jpeg?w=120&h=120&fit=crop&q=100',
  },
  {
    id: 2,
    product: 'Nissan Altema',
    location: 'Irbid',
    car_no: 1599,
    cost: 1200,
    sales: 48,
    speed: 8,
  
    status: 'normal_speed',
    model: 'XPS 15 9520',
    totalSold: 180,
    incoming: 25,
    colors: ['Platinum Silver', 'Frost White'],
    image:
      'https://static01.nyt.com/images/2007/05/27/automobiles/600-auto-01.jpg?quality=75&auto=webp&disable=upscale',
  },
  {
    id: 3,
    product: 'Hunday',
    location: 'SAM-ODG9',
    car_no: 1299,
    cost: 950,
    sales: 52,
    speed: 0,
   
    status: 'normal_speed',
    model: 'LC49G95TSSNXZA',
    totalSold: 120,
    incoming: 15,
    colors: ['Black'],
    image:
      'https://static01.nyt.com/images/2007/05/27/automobiles/600-auto-01.jpg?quality=75&auto=webp&disable=upscale',
  },
  {
    id: 4,
    product: 'BMW E60',
    location: 'Aqaba',
    car_no: 149,
    cost: 110,
    sales: 21,
    speed: 25,
   
    status: 'High_Speed',
    model: 'YETIX',
    totalSold: 300,
    incoming: 40,
    colors: ['Black', 'White', 'Blue'],
    image:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIH2sdXcosYK62HdWFP9xvRTh-DZXZBYpA_w&s',
  },
  {
    id: 5,
    product: 'BMW E36',
    location: 'Amman',
    car_no: 399,
    cost: 280,
    sales: 17,
    speed: 12,
    
    status: 'High_Speed',
    model: 'WH-1000XM5',
    totalSold: 400,
    incoming: 50,
    colors: ['Black', 'Silver'],
    image:
      'https://maessencsc.com/wp-content/uploads/2025/08/bmw-m3-e36-sedan-1997-carbon-schwartz.jpg',
  },
  {
    id: 6,
    product: 'Apple MacBook Pro 14',
    location: 'Amman',
    car_no: 1999,
    cost: 1450,
    sales: 95,
    speed: 8,
  
    status: 'High_Speed',
    model: 'A2442',
    totalSold: 474,
    incoming: 24,
    colors: ['Space Gray', 'Silver'],
    image:
      'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=120&h=120&fit=crop&q=100',
  },
  
  {
    id: 20,
    product: 'Aputure Amaran 200x',
    location: 'Zarqa',
    car_no: 349,
    cost: 250,
    sales: 20,
    speed: 6,
   
    status: 'High_Speed',
    model: 'Amaran 200x',
    totalSold: 140,
    incoming: 10,
    colors: ['Black'],
    image: 'https://m.media-amazon.com/images/I/6120ERqr3xL._UF120,120_QL100_.jpg',
  },
];