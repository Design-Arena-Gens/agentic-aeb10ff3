export type Destination = {
  id: string;
  name: string;
  country: string;
  region: 'europe' | 'asia' | 'americas' | 'africa' | 'oceania' | 'middle-east';
  description: string;
  bestTime: string;
  idealDuration: string;
  travelStyles: ('culture' | 'outdoors' | 'beach' | 'food' | 'luxury' | 'budget' | 'family')[];
  highlights: string[];
  image: string;
  tags: string[];
};

export const destinations: Destination[] = [
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'asia',
    description:
      'Immerse yourself in centuries-old temples, serene zen gardens, and traditional tea houses nestled within a modern cityscape.',
    bestTime: 'March-May & October-November',
    idealDuration: '4-5 days',
    travelStyles: ['culture', 'food', 'luxury'],
    highlights: ['Fushimi Inari Shrine', 'Arashiyama Bamboo Forest', 'Nishiki Market food crawl'],
    image:
      'https://images.unsplash.com/photo-1526481280695-3c469ef2cf1c?auto=format&fit=crop&w=1200&q=80',
    tags: ['Cherry blossoms', 'Tea ceremony', 'Temple hopping']
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'europe',
    description:
      'A pastel-hued coastal capital with historic tram rides, soulful fado music, and a thriving culinary scene.',
    bestTime: 'April-June & September-October',
    idealDuration: '3-4 days',
    travelStyles: ['food', 'culture', 'budget'],
    highlights: ['Belém Tower sunset', 'Pastéis de nata tasting', 'Day trip to Sintra'],
    image:
      'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=1200&q=80',
    tags: ['Street art', 'Coastal views', 'Nightlife']
  },
  {
    id: 'banff',
    name: 'Banff National Park',
    country: 'Canada',
    region: 'americas',
    description:
      'Snow-dusted peaks, turquoise glacial lakes, and wildlife encounters define this quintessential Rockies adventure.',
    bestTime: 'June-September',
    idealDuration: '5-7 days',
    travelStyles: ['outdoors', 'family', 'budget'],
    highlights: ['Hike to Lake Agnes Tea House', 'Sunrise at Moraine Lake', 'Banff Upper Hot Springs'],
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    tags: ['Wildlife', 'Glacial lakes', 'Scenic drives']
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    country: 'South Africa',
    region: 'africa',
    description:
      'Where rugged mountains meet the Atlantic, delivering world-class food, wine, and outdoor thrills.',
    bestTime: 'November-March',
    idealDuration: '5-6 days',
    travelStyles: ['outdoors', 'food', 'family'],
    highlights: ['Table Mountain cableway', 'Cape Winelands tasting', 'Penguins at Boulders Beach'],
    image:
      'https://images.unsplash.com/photo-1543248939-ff40856f65d4?auto=format&fit=crop&w=1200&q=80',
    tags: ['Wine tours', 'Urban culture', 'Coastal drives']
  },
  {
    id: 'queenstown',
    name: 'Queenstown',
    country: 'New Zealand',
    region: 'oceania',
    description:
      'The adventure capital of the world with jaw-dropping alpine scenery and heart-pumping activities year-round.',
    bestTime: 'December-February for summer, June-August for winter sports',
    idealDuration: '4-6 days',
    travelStyles: ['outdoors', 'luxury', 'family'],
    highlights: ['Milford Sound cruise', 'Central Otago wine tour', 'Shotover Jet boating'],
    image:
      'https://images.unsplash.com/photo-1502786129293-79981df4e689?auto=format&fit=crop&w=1200&q=80',
    tags: ['Adventure sports', 'Scenic flights', 'Hiking']
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'middle-east',
    description:
      'Futuristic skyline, luxury shopping, desert escapes, and innovative dining define this Middle Eastern metropolis.',
    bestTime: 'November-March',
    idealDuration: '4-5 days',
    travelStyles: ['luxury', 'family', 'food'],
    highlights: ['Sunset at Burj Khalifa', 'Desert safari', 'Old Dubai souks'],
    image:
      'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=1200&q=80',
    tags: ['Desert adventure', 'Architecture', 'Fine dining']
  }
];
