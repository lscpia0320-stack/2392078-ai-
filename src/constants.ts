import { Trend, Project, Playlist, ArtistFashion } from './types.ts';

export const TRENDS: Trend[] = [
  {
    id: '1',
    genre: 'Afrobeats',
    description: '서아프리카에서 시작된 리듬이 틱톡과 숏폼을 타고 전 세계 클럽과 차트를 점령하고 있습니다.',
    growth: '+142%',
    share: 68,
    imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/genre/afro-001',
  },
  {
    id: '2',
    genre: 'K-pop Global Expansion',
    description: '단순한 장르를 넘어 하나의 거대한 문화 현상이 된 K-pop은 이제 라틴 아메리카와 유럽까지 그 영향력을 확장하고 있습니다.',
    growth: '+215%',
    share: 82,
    imageUrl: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/genre/k-pop-001',
  },
  {
    id: '3',
    genre: 'Retro-Futurism',
    description: '80년대 감성을 현대적으로 재해석한 사운드가 MZ세대의 새로운 노스텔지어를 자극하며 장기 차트 아웃을 거부합니다.',
    growth: '+85%',
    share: 45,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/search/retro%20futurism/playlists',
  },
];

export const PLAYLISTS: Playlist[] = [
  { id: '1', title: 'Global Groove 2026', slug: 'Afrobeats & Latin', imageUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=600', link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o' },
  { id: '2', title: 'Seoul Soundwave', slug: 'Next-Gen K-Pop', imageUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=600', link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o' },
  { id: '3', title: 'Neon Nostalgia', slug: 'Synth & Retro', imageUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=600', link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o' },
  { id: '4', title: 'Street Strategy', slug: 'Hip-Hop Culture', imageUrl: 'https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&q=80&w=600', link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Gen Z Music Consumption Analysis',
    category: 'Data Analysis',
    imageUrl: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o',
  },
  {
    id: '2',
    title: 'Spotify Brand Identity Redesign',
    category: 'Motion Design',
    imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o',
  },
  {
    id: '3',
    title: 'Emerging Artists Spotlight Campaign',
    category: 'Content Direction',
    imageUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o',
  },
  {
    id: '4',
    title: 'Sustainable K-culture Digital Exhibition',
    category: 'Culture Content',
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o',
  },
  {
    id: '5',
    title: 'Mood-based Playlist Algorithm Research',
    category: 'Trend Report',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o',
  },
  {
    id: '6',
    title: 'Global Music Market Trend Index 2024',
    category: 'Data Strategy',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    link: 'https://open.spotify.com/section/0JQ5DAqbMKFL9UuPcm2S6o',
  },
];

export const MARKET_SHARE = [
  { name: 'Afrobeats', share: 15, color: '#1DB954' },
  { name: 'K-Pop', share: 22, color: '#FF4E00' },
  { name: 'Synthwave', share: 12, color: '#9D00FF' },
  { name: 'Latin', share: 18, color: '#FFD700' },
  { name: 'Hip-Hop', share: 33, color: '#B3B3B3' },
];

export const KEY_STRENGTHS = [
  {
    title: 'Music Production & Deep Insight',
    description: 'Logic Pro 11 기반의 아티스트로서 음악의 구조를 직접 설계합니다. 단순 청취를 넘어 사운드 엔지니어링적 시각으로 트렌드를 분석합니다.',
    category: 'Technical',
    icon: 'Headphones',
  },
  {
    title: 'Euro-Market Specialist',
    description: '장기간의 유럽 거주 경험을 통해 현지 문화 씬(Scene)을 몸으로 체감했습니다. 유럽 시장의 독특한 니즈와 글로벌 확장성을 정확히 꿰뚫어 봅니다.',
    category: 'Global',
    icon: 'Globe',
  },
  {
    title: 'Fashion & MZ Trend Curator',
    description: '패션 크리에이티브 전공자로서 음악의 시각적 가치를 창출합니다. MZ세대가 열광하는 패션과 음악의 결합 지점을 정확히 파악하여 브랜드 가치를 높입니다.',
    category: 'Creative',
    icon: 'Sparkles',
  },
];

export const ARTIST_FASHION: ArtistFashion[] = [
  {
    id: '1',
    name: 'DPR IAN',
    concept: 'Dark Romanticism & Cinematic Visuals',
    description: '고딕 요소와 락스타 에스테틱의 결합 분석.',
    analysisNote: '그의 음악이 가진 몽환적이고 어두운 서사는 벨벳 텍스처와 은빛 액세서리, 그리고 흐트러진 테일러링을 통해 시각적으로 완성됩니다. 무대 위의 카리스마는 이 \'다크 로맨티시즘\'에서 기인합니다.',
    imageUrl: '', // Removing broken images
    musicStyle: 'Alternative R&B / Art Pop',
    themeColor: '#000000',
    accentColor: '#FF0000',
    keywords: ['Leather', 'Harness', 'Tattoo', 'Cinematic Goth'],
  },
  {
    id: '2',
    name: 'Keshi',
    concept: 'Vintage Lo-fi & Soft Grunge',
    description: '미니멀한 실루엣과 빈티지한 텍스처의 조화.',
    analysisNote: '로파이한 감성의 어쿠스틱 사운드는 물 빠진 데님, 오버사이즈 니트, 그리고 레이어드된 빈티지 티셔츠와 공명합니다. 꾸미지 않은 듯한 \'소프트 그런지\'룩은 그의 음악적 진정성을 대변합니다.',
    imageUrl: '', // Removing broken images
    musicStyle: 'Lo-fi / Bedroom Pop',
    themeColor: '#2C1B10',
    accentColor: '#E6D5C3',
    keywords: ['Vintage', 'Lo-fi', 'Oversized', 'Flannel'],
  },
  {
    id: '3',
    name: 'Playboi Carti',
    concept: 'Vamp & Avant-garde Street',
    description: '하이엔드 고딕 패션이 힙합 씬에 미친 영향.',
    analysisNote: '실험적인 비트와 반복적인 훅은 릭 오웬스나 발렌시아가와 같은 아반가르드 패션과 결합하여 새로운 \'벰프(Vamp)\' 문화를 창조했습니다. 이는 단순한 힙합 패션을 넘어 하나의 장르적 미학을 제시합니다.',
    imageUrl: '', // Removing broken images
    musicStyle: 'Experimental Trap / Punk Rap',
    themeColor: '#000000',
    accentColor: '#9D00FF',
    keywords: ['Avant-garde', 'High-end Goth', 'Rick Owens aesthetic'],
  },
];
