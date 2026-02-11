import { Movie } from './types';

// Your Actual Bot Username
export const BOT_USERNAME = 'Cinaflix_Streembot';

// Static Data - Demo Movies with Real Posters
export const INITIAL_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Squid Game Season 2',
    thumbnail: 'https://i.ibb.co/z5Y7qSc/squid-game-s2.jpg',
    category: 'Korean Drama',
    telegramCode: 'squid_s2',
    rating: 9.1,
    views: '2,850',
    year: '2024',
    quality: '4K HDR',
    description: 'The game continues. New players, new rules, same deadly stakes.',
    episodes: [
      { id: 'e1', number: 1, season: 2, title: 'Red Light, Green Light', duration: '1h 03m', telegramCode: 'sg2_ep1' },
      { id: 'e2', number: 2, season: 2, title: 'Hell', duration: '59m', telegramCode: 'sg2_ep2' },
      { id: 'e3', number: 3, season: 2, title: 'The Man with the Umbrella', duration: '58m', telegramCode: 'sg2_ep3' },
    ]
  },
  {
    id: '2',
    title: 'Money Heist: Korea',
    thumbnail: 'https://i.ibb.co/7X3J9YJ/money-heist-korea.jpg',
    category: 'Korean Drama',
    telegramCode: 'mh_korea_s1',
    rating: 8.5,
    views: '1,240',
    year: '2022',
    quality: '1080p',
    description: 'Thieves overtake the mint of a unified Korea. With hostages trapped inside, the police must stop them.',
    episodes: [
      { id: 'e1', number: 1, season: 1, title: 'Episode 1', duration: '1h 05m', telegramCode: 'mh_ep1' },
      { id: 'e2', number: 2, season: 1, title: 'Episode 2', duration: '58m', telegramCode: 'mh_ep2' },
      { id: 'e3', number: 3, season: 1, title: 'Episode 3', duration: '1h 02m', telegramCode: 'mh_ep3' },
    ]
  },
  {
    id: '3',
    title: 'All of Us Are Dead',
    thumbnail: 'https://i.ibb.co/9y7K1Qx/all-of-us-are-dead.jpg',
    category: 'Korean Drama',
    telegramCode: 'aouad_s1',
    rating: 8.8,
    views: '1,890',
    year: '2022',
    quality: 'HD',
    description: 'A high school becomes ground zero for a zombie virus outbreak.',
    episodes: [
      { id: 'e1', number: 1, season: 1, title: 'Episode 1', duration: '1h 06m', telegramCode: 'aouad_ep1' },
      { id: 'e2', number: 2, season: 1, title: 'Episode 2', duration: '1h 10m', telegramCode: 'aouad_ep2' },
      { id: 'e3', number: 3, season: 1, title: 'Episode 3', duration: '56m', telegramCode: 'aouad_ep3' },
    ]
  },
  {
    id: '4',
    title: 'Stranger Things Season 5',
    thumbnail: 'https://i.ibb.co/7NF3M5p/stranger-things-s5.jpg',
    category: 'Series',
    telegramCode: 'st_s5',
    rating: 9.0,
    views: '2,980',
    year: '2024',
    quality: 'Dolby Vision',
    description: 'The final chapter of the Hawkins saga begins.',
    episodes: [
      { id: 'e1', number: 1, season: 5, title: 'Chapter One: The Crawl', duration: '55m', telegramCode: 'st5_ep1' },
      { id: 'e2', number: 2, season: 5, title: 'Chapter Two: The Vanishing', duration: '1h 02m', telegramCode: 'st5_ep2' },
      { id: 'e3', number: 3, season: 5, title: 'Chapter Three: The Turn', duration: '58m', telegramCode: 'st5_ep3' },
    ]
  },
  {
    id: '5',
    title: 'Wednesday Season 2',
    thumbnail: 'https://i.ibb.co/K5ywJnN/wednesday-s2.jpg',
    category: 'Series',
    telegramCode: 'wednesday_s2',
    rating: 8.9,
    views: '2,100',
    year: '2024',
    quality: '4K',
    description: 'Wednesday Addams returns to Nevermore Academy for more mysteries.',
    episodes: [
      { id: 'e1', number: 1, season: 2, title: 'A New Term', duration: '50m', telegramCode: 'wed_s2_ep1' },
      { id: 'e2', number: 2, season: 2, title: 'The Visitor', duration: '48m', telegramCode: 'wed_s2_ep2' },
    ]
  },
  {
    id: '6',
    title: 'Jawan',
    thumbnail: 'https://i.ibb.co/YcRFk3w/jawan.jpg',
    category: 'Exclusive',
    telegramCode: 'jawan_4k',
    rating: 9.5,
    views: '2,950',
    year: '2023',
    quality: '4K',
    description: 'A high-octane action thriller outlining the emotional journey of a man who is set to rectify the wrongs in the society.'
  },
  {
    id: '7',
    title: 'Pathaan',
    thumbnail: 'https://i.ibb.co/hBvxJ9w/pathaan.jpg',
    category: 'Exclusive',
    telegramCode: 'pathaan_hd',
    rating: 9.2,
    views: '2,800',
    year: '2023',
    quality: '4K HDR',
    description: 'An Indian spy takes on the leader of a group of mercenaries who have nefarious plans to target his homeland.'
  },
  {
    id: '8',
    title: 'Avatar: The Way of Water',
    thumbnail: 'https://i.ibb.co/tXjgNVW/avatar-2.jpg',
    category: 'Exclusive',
    telegramCode: 'avatar_2_hd',
    rating: 8.2,
    views: '2,400',
    year: '2022',
    quality: '3D IMAX',
    description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora.'
  },
  {
    id: '9',
    title: 'Oppenheimer',
    thumbnail: 'https://i.ibb.co/92KxJnN/oppenheimer.jpg',
    category: 'Exclusive',
    telegramCode: 'oppenheimer_4k',
    rating: 9.8,
    views: '2,999',
    year: '2023',
    quality: '4K IMAX',
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.'
  },
  {
    id: '10',
    title: 'Dune: Part Two',
    thumbnail: 'https://i.ibb.co/sgP7hXN/dune-2.jpg',
    category: 'Exclusive',
    telegramCode: 'dune_2_hd',
    rating: 9.3,
    views: '2,650',
    year: '2024',
    quality: '4K HDR',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.'
  }
];

export const CATEGORIES = ['Exclusive', 'Korean Drama', 'Series', 'All'];