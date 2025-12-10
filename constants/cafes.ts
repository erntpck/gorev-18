export interface Cafe {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  image: string;
  description: string;
  rating: number;
  logo: any;
}

export const cafes: Cafe[] = [
  {
    id: '1',
    name: 'Chief Bogo',
    latitude: 37.8651,
    longitude: 27.8442,
    image: require('../assets/cafes/ChiefBogocafe.png'),
    description:
      'Kahvelerimiz disiplinli, sıcaklığı milimi milimine ayarlı. Çok sıcak içersen rapor yazarım.',
    rating: 4.5,
    logo: require('../assets/cafes/ChiefBogo.png'),
  },
  {
    id: '2',
    name: 'Clawhauser',
    latitude: 37.8681,
    longitude: 27.8462,
    image: require('../assets/cafes/ClawhauserCafe.png'),
    description: 'Ayyy! Donutlar taze, kahveler yumuşacık! Bir tane içmeden gitmek yasak!—Lütfen?',
    rating: 4.7,
    logo: require('../assets/cafes/Clawhauser.png'),
  },
  {
    id: '3',
    name: 'Flash',
    latitude: 37.8621,
    longitude: 27.8422,
    image: require('../assets/cafes/FlashCafe.png'),
    description: 'Ayyy! Donutlar taze, kahveler yumuşacık! Bir tane içmeden gitmek yasak!—Lütfen?',
    rating: 4.3,
    logo: require('../assets/cafes/Flash1.png'),
  },
  {
    id: '4',
    name: 'JudyHopps',
    latitude: 37.8701,
    longitude: 27.8482,
    image: require('../assets/cafes/JudyHoppsCafe.png'),
    description: 'Ayyy! Donutlar taze, kahveler yumuşacık! Bir tane içmeden gitmek yasak!—Lütfen?',
    rating: 4.4,
    logo: require('../assets/cafes/JudyHopps.png'),
  },
  {
    id: '5',
    name: 'Mayor Lionheart',
    latitude: 37.8641,
    longitude: 27.8452,
    image: require('../assets/cafes/MayorLionheartCafe.png'),
    description: 'Ayyy! Donutlar taze, kahveler yumuşacık! Bir tane içmeden gitmek yasak!—Lütfen?',
    rating: 4.6,
    logo: require('../assets/cafes/MayorLionheart.png'),
  },
  {
    id: '6',
    name: 'NickWilde',
    latitude: 37.8671,
    longitude: 27.8432,
    image: require('../assets/cafes/NickWildeCafe.png'),
    description:
      'Kahveler o kadar sıcak ki… fiyatları görünce sen de terlersin. Şaka şaka, gel bir moka ısmarlayayım.',
    rating: 4.8,
    logo: require('../assets/cafes/NickWilde.png'),
  },
];
