export interface RhymeItem {
  id: string;
  title: string;
  subtitle: string;
  language: 'bn' | 'en';
  author: string;
  accentColor: string;
  illustration: string;
  lines: string[];
}

export interface StoryPage {
  text: string;
  image: string;
}

export interface StoryItem {
  id: string;
  title: string;
  moral: string;
  coverImage: string;
  readTimeLabel: string;
  pages: StoryPage[];
}

export interface LetterCard {
  char: string;
  word: string;
  pronunciation: string;
  category: 'swaraborno' | 'byanjanborno' | 'english' | 'numbers';
  lang: 'bn' | 'en';
  hintCount?: number;
}

export const HERO_IMAGE = '/src/assets/images/hero_sonamonir_school_1795693118569.jpg';
export const CHAND_MAMA_IMAGE = '/src/assets/images/rhyme_chand_mama_1795694084715.jpg';
export const PROJAPOTI_IMAGE = '/src/assets/images/rhyme_projapoti_1795694083814.jpg';

export const RHYMES: RhymeItem[] = [
  {
    id: 'chand-mama',
    title: 'আয় আয় চাঁদ মামা',
    subtitle: 'প্রচলিত বাংলা ছড়া',
    language: 'bn',
    author: 'লোকছড়া',
    accentColor: 'teal',
    illustration: '/src/assets/images/rhyme_chand_mama_1795694084715.jpg',
    lines: [
      'আয় আয় চাঁদ মামা, টিপ দিয়ে যা,',
      'চাঁদের কপালে চাঁদ, টিপ দিয়ে যা।',
      'ধান ভানলে কুঁড়ো দেবো,',
      'মাছ কাটলে মুড়ো দেবো,',
      'কালো গাইয়ের দুধ দেবো,',
      'দুধ খাবার বাটি দেবো,',
      'চাঁদের কপালে চাঁদ, টিপ দিয়ে যা।',
    ],
  },
  {
    id: 'am-pata',
    title: 'আম পাতা জোড়া জোড়া',
    subtitle: 'শিশুতোষ ছড়া',
    language: 'bn',
    author: 'লোকছড়া',
    accentColor: 'emerald',
    illustration: '/src/assets/images/hero_sonamonir_school_1795693118569.jpg',
    lines: [
      'আম পাতা জোড়া জোড়া,',
      'মারবো চাবুক চড়বো ঘোড়া।',
      'ওরে বুবু সরে দাঁড়া,',
      'আসছে আমার পাগলা ঘোড়া।',
      'পাগলা ঘোড়া ক্ষেপেছে,',
      'চাবুক ছুঁড়ে মেরেছে।',
    ],
  },
  {
    id: 'kathbirali',
    title: 'কাঠবিড়ালি',
    subtitle: 'কাজী নজরুল ইসলাম',
    language: 'bn',
    author: 'কাজী নজরুল ইসলাম',
    accentColor: 'amber',
    illustration: '/src/assets/images/story_fox_grapes_1795693118681.jpg',
    lines: [
      'কাঠবিড়ালি! কাঠবিড়ালি! পেয়ারা তুমি খাও?',
      'গুড়-মুড়ি খাও? দুধ-ভাত খাও? বাতাবি নেবু? লাউ?',
      'বেড়াল-বাচ্চা? কুকুর-ছানা? তাও —',
      'ডাইনি তুমি হোঁতকা পেটুক,',
      'খাও একা পাও যেথায় যেটুক!',
      'বাতাবি-নেবু সকলগুলো একলা খেলি দুষ্টু!',
    ],
  },
  {
    id: 'projapoti',
    title: 'প্রজাপতি প্রজাপতি',
    subtitle: 'প্রকৃতি ও রঙের ছড়া',
    language: 'bn',
    author: 'ছোটদের ছড়া',
    accentColor: 'sky',
    illustration: '/src/assets/images/rhyme_projapoti_1795694083814.jpg',
    lines: [
      'প্রজাপতি প্রজাপতি,',
      'কোথায় পেলে ভাই এমন রঙিন পাখা?',
      'টুকটুকে লাল নীল ঝিলিমিলি আঁকা-বাঁকা।',
      'তুমি ফুলের মধু খাও,',
      'উড়ে উড়ে দূরে যাও,',
      'আমাকে একটু দাও না তোমার পাখা।',
    ],
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    subtitle: 'Classic English Nursery Rhyme',
    language: 'en',
    author: 'Jane Taylor',
    accentColor: 'sky',
    illustration: '/src/assets/images/rhyme_chand_mama_1795694084715.jpg',
    lines: [
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
      'Up above the world so high,',
      'Like a diamond in the sky.',
      'Twinkle, twinkle, little star,',
      'How I wonder what you are!',
    ],
  },
  {
    id: 'baa-baa',
    title: 'Baa, Baa, Black Sheep',
    subtitle: 'Counting & Kindness Rhyme',
    language: 'en',
    author: 'Traditional',
    accentColor: 'teal',
    illustration: '/src/assets/images/story_rabbit_turtle_1795693119593.jpg',
    lines: [
      'Baa, baa, black sheep, have you any wool?',
      'Yes sir, yes sir, three bags full.',
      'One for the master, and one for the dame,',
      'And one for the little boy who lives down the lane.',
    ],
  },
];

export const STORIES: StoryItem[] = [
  {
    id: 'thirsty-crow',
    title: 'বুদ্ধিমান তৃষ্ণার্ত কাক',
    moral: 'বুদ্ধি আর ধৈর্য থাকলে কঠিন কাজও সহজ হয়।',
    coverImage: '/src/assets/images/story_thirsty_crow_1795693119079.jpg',
    readTimeLabel: '৩ পৃষ্ঠা · নীতিগল্প',
    pages: [
      {
        text: 'এক গ্রীষ্মের দুপুরে একটি কাক খুব তৃষ্ণার্ত হয়ে পড়ল। সে পানির খোঁজে এদিক-ওদিক উড়তে লাগল, কিন্তু কোথাও পানি পেল না।',
        image: '/src/assets/images/story_thirsty_crow_1795693119079.jpg',
      },
      {
        text: 'হঠাৎ একটি বাগানে সে একটি মাটির কলসি দেখতে পেল। কলসির একদম তলায় অল্প একটু পানি ছিল। কাকের ঠোঁট সেখানে পৌঁছাল না।',
        image: '/src/assets/images/story_thirsty_crow_1795693119079.jpg',
      },
      {
        text: 'কাক বুদ্ধি খাটিয়ে ছোট ছোট নুড়িপাথর এনে কলসিতে ফেলতে শুরু করল। ধীরে ধীরে পানি উপরে উঠে এল! কাক পেট ভরে পানি পান করে উড়ে গেল।',
        image: '/src/assets/images/story_thirsty_crow_1795693119079.jpg',
      },
    ],
  },
  {
    id: 'rabbit-turtle',
    title: 'খরগোশ ও কচ্ছপের দৌড়',
    moral: 'অহংকার না করে নিয়মিত চেষ্টা করলে জয় নিশ্চিত।',
    coverImage: '/src/assets/images/story_rabbit_turtle_1795693119593.jpg',
    readTimeLabel: '৩ পৃষ্ঠা · নীতিগল্প',
    pages: [
      {
        text: 'সবুজ বনে এক খরগোশ নিজের দ্রুত গতির জন্য খুব গর্ব করত। সে ধীরে হাঁটা কচ্ছপকে নিয়ে হাসাহাসি করে দৌড় প্রতিযোগিতার ডাক দিল।',
        image: '/src/assets/images/story_rabbit_turtle_1795693119593.jpg',
      },
      {
        text: 'দৌড় শুরু হলো। খরগোশ অনেক দূর এগিয়ে গিয়ে ভাবল—কচ্ছপ তো অনেক পেছনে, একটু গাছের ছায়ায় ঘুমিয়ে নিই। সে গভীর ঘুমে তলিয়ে গেল।',
        image: '/src/assets/images/story_rabbit_turtle_1795693119593.jpg',
      },
      {
        text: 'এদিকে কচ্ছপ থেমে না থেকে ধীরে ধীরে এগিয়ে চলল। খরগোশের ঘুম ভাঙার আগেই হাসিমুখে কচ্ছপ শেষ সীমায় পৌঁছে জয়ী হলো।',
        image: '/src/assets/images/story_rabbit_turtle_1795693119593.jpg',
      },
    ],
  },
  {
    id: 'fox-grapes',
    title: 'চতুর শেয়াল ও আঙুর ফল',
    moral: 'চেষ্টা ছাড়া কোনো কিছুকে দোষ দেওয়া উচিত নয়।',
    coverImage: '/src/assets/images/story_fox_grapes_1795693118681.jpg',
    readTimeLabel: '৩ পৃষ্ঠা · মজার গল্প',
    pages: [
      {
        text: 'একদিন বিকেলে ক্ষুধার্ত একটি লাল শেয়াল বাগানের পাশ দিয়ে যাচ্ছিল। সে মাচায় ঝুলন্ত পাকা পাকা বেগুনি আঙুরের থোকা দেখতে পেল।',
        image: '/src/assets/images/story_fox_grapes_1795693118681.jpg',
      },
      {
        text: 'আঙুরগুলো অনেক উঁচুতে ঝুলছিল। শেয়ালটি লাফ দিল, আবার লাফ দিল—কিন্তু কিছুতেই আঙুরের নাগাল পেল না।',
        image: '/src/assets/images/story_fox_grapes_1795693118681.jpg',
      },
      {
        text: 'অবশেষে ক্লান্ত হয়ে শেয়াল মুখ ঘুরিয়ে বলল, "ওহ! এই আঙুর ফল তো নিশ্চয়ই টক, আমি খাব না!" এই বলে সে বনে ফিরে গেল।',
        image: '/src/assets/images/story_fox_grapes_1795693118681.jpg',
      },
    ],
  },
];

export const SWARABORNO: LetterCard[] = [
  {char: 'অ', word: 'অজগর', pronunciation: 'অ-তে অজগর আসছে তেড়ে', category: 'swaraborno', lang: 'bn'},
  {char: 'আ', word: 'আম', pronunciation: 'আ-তে আমটি আমি খাব পেড়ে', category: 'swaraborno', lang: 'bn'},
  {char: 'ই', word: 'ইলিশ', pronunciation: 'ই-তে ইলিশ ভাজা খেতে মজা', category: 'swaraborno', lang: 'bn'},
  {char: 'ঈ', word: 'ঈগল', pronunciation: 'ঈ-তে ঈগল পাখি আকাশে ওড়ে', category: 'swaraborno', lang: 'bn'},
  {char: 'উ', word: 'উট', pronunciation: 'উ-তে উট চলেছে মরুর দেশে', category: 'swaraborno', lang: 'bn'},
  {char: 'ঊ', word: 'ঊষা', pronunciation: 'ঊ-তে ঊষা আলো ছড়ায় ভোরে', category: 'swaraborno', lang: 'bn'},
  {char: 'ঋ', word: 'ঋতু', pronunciation: 'ঋ-তে ঋতু আসে নতুন সাজে', category: 'swaraborno', lang: 'bn'},
  {char: 'এ', word: 'একতারা', pronunciation: 'এ-তে একতারা বাজে মধুর সুরে', category: 'swaraborno', lang: 'bn'},
  {char: 'ঐ', word: 'ঐরাবত', pronunciation: 'ঐ-তে ঐরাবত হাতি হেঁটে চলে', category: 'swaraborno', lang: 'bn'},
  {char: 'ও', word: 'ওল', pronunciation: 'ও-তে ওল খেলে গলা ধরে', category: 'swaraborno', lang: 'bn'},
  {char: 'ঔ', word: 'ঔষধ', pronunciation: 'ঔ-তে ঔষধ খেলে অসুখ সারে', category: 'swaraborno', lang: 'bn'},
];

export const BYANJANBORNO: LetterCard[] = [
  {char: 'ক', word: 'কলা', pronunciation: 'ক-তে কলা খায় বানর ছানা', category: 'byanjanborno', lang: 'bn'},
  {char: 'খ', word: 'খরগোশ', pronunciation: 'খ-তে খরগোশ ছুটে চলে মাঠে', category: 'byanjanborno', lang: 'bn'},
  {char: 'গ', word: 'গরু', pronunciation: 'গ-তে গরু দেয় মিষ্টি দুধ', category: 'byanjanborno', lang: 'bn'},
  {char: 'ঘ', word: 'ঘড়ি', pronunciation: 'ঘ-তে ঘড়ি বলে সঠিক সময়', category: 'byanjanborno', lang: 'bn'},
  {char: 'ঙ', word: 'ব্যাঙ', pronunciation: 'ঙ-তে ব্যাঙ ডাকে বর্ষাকালে', category: 'byanjanborno', lang: 'bn'},
  {char: 'চ', word: 'চশমা', pronunciation: 'চ-তে চশমা পরে দাদু ভাই', category: 'byanjanborno', lang: 'bn'},
  {char: 'ছ', word: 'ছাতা', pronunciation: 'ছ-তে ছাতা ধরে রোদ-বৃষ্টিতে', category: 'byanjanborno', lang: 'bn'},
  {char: 'জ', word: 'জাহাজ', pronunciation: 'জ-তে জাহাজ ভাসে সাগর জলে', category: 'byanjanborno', lang: 'bn'},
  {char: 'ঝ', word: 'ঝুড়ি', pronunciation: 'ঝ-তে ঝুড়ি ভরা টাটকা ফল', category: 'byanjanborno', lang: 'bn'},
  {char: 'ট', word: 'টিয়া', pronunciation: 'ট-তে টিয়া পাখির লাল ঠোঁট', category: 'byanjanborno', lang: 'bn'},
  {char: 'ঠ', word: 'ঠেলাগাড়ি', pronunciation: 'ঠ-তে ঠেলাগাড়ি চলে পথে', category: 'byanjanborno', lang: 'bn'},
  {char: 'ড', word: 'ডাব', pronunciation: 'ড-তে ডাবের পানি মিষ্টি ভারি', category: 'byanjanborno', lang: 'bn'},
  {char: 'ঢ', word: 'ঢাক', pronunciation: 'ঢ-তে ঢাক বাজে উৎসবের দিনে', category: 'byanjanborno', lang: 'bn'},
  {char: 'ত', word: 'তালা', pronunciation: 'ত-তে তালা দিয়ে ঘর রাখি', category: 'byanjanborno', lang: 'bn'},
  {char: 'থ', word: 'থালা', pronunciation: 'থ-তে থালা ভরা গরম ভাত', category: 'byanjanborno', lang: 'bn'},
  {char: 'দ', word: 'দোয়েল', pronunciation: 'দ-তে দোয়েল আমাদের জাতীয় পাখি', category: 'byanjanborno', lang: 'bn'},
  {char: 'ধ', word: 'ধান', pronunciation: 'ধ-তে ধান থেকে চাল হয়', category: 'byanjanborno', lang: 'bn'},
  {char: 'ন', word: 'নৌকা', pronunciation: 'ন-তে নৌকা ভাসে নদীর বুকে', category: 'byanjanborno', lang: 'bn'},
  {char: 'প', word: 'পাখি', pronunciation: 'প-তে পাখি ডাকে ভোরবেলায়', category: 'byanjanborno', lang: 'bn'},
  {char: 'ফ', word: 'ফুল', pronunciation: 'ফ-তে ফুল ফোটে বাগানে', category: 'byanjanborno', lang: 'bn'},
  {char: 'ব', word: 'বই', pronunciation: 'ব-তে বই পড়ি মন দিয়ে', category: 'byanjanborno', lang: 'bn'},
  {char: 'ম', word: 'ময়ূর', pronunciation: 'ম-তে ময়ূর নাচে পেখম মেলে', category: 'byanjanborno', lang: 'bn'},
];

export const ENGLISH_ABC: LetterCard[] = [
  {char: 'A', word: 'Apple', pronunciation: 'A for Apple', category: 'english', lang: 'en'},
  {char: 'B', word: 'Ball', pronunciation: 'B for Ball', category: 'english', lang: 'en'},
  {char: 'C', word: 'Cat', pronunciation: 'C for Cat', category: 'english', lang: 'en'},
  {char: 'D', word: 'Duck', pronunciation: 'D for Duck', category: 'english', lang: 'en'},
  {char: 'E', word: 'Elephant', pronunciation: 'E for Elephant', category: 'english', lang: 'en'},
  {char: 'F', word: 'Fish', pronunciation: 'F for Fish', category: 'english', lang: 'en'},
  {char: 'G', word: 'Grapes', pronunciation: 'G for Grapes', category: 'english', lang: 'en'},
  {char: 'H', word: 'House', pronunciation: 'H for House', category: 'english', lang: 'en'},
  {char: 'I', word: 'Ice Cream', pronunciation: 'I for Ice Cream', category: 'english', lang: 'en'},
  {char: 'J', word: 'Jug', pronunciation: 'J for Jug', category: 'english', lang: 'en'},
  {char: 'K', word: 'Kite', pronunciation: 'K for Kite', category: 'english', lang: 'en'},
  {char: 'L', word: 'Lion', pronunciation: 'L for Lion', category: 'english', lang: 'en'},
  {char: 'M', word: 'Mango', pronunciation: 'M for Mango', category: 'english', lang: 'en'},
  {char: 'N', word: 'Nest', pronunciation: 'N for Nest', category: 'english', lang: 'en'},
  {char: 'O', word: 'Orange', pronunciation: 'O for Orange', category: 'english', lang: 'en'},
  {char: 'P', word: 'Parrot', pronunciation: 'P for Parrot', category: 'english', lang: 'en'},
  {char: 'Q', word: 'Queen', pronunciation: 'Q for Queen', category: 'english', lang: 'en'},
  {char: 'R', word: 'Rabbit', pronunciation: 'R for Rabbit', category: 'english', lang: 'en'},
  {char: 'S', word: 'Sun', pronunciation: 'S for Sun', category: 'english', lang: 'en'},
  {char: 'T', word: 'Tiger', pronunciation: 'T for Tiger', category: 'english', lang: 'en'},
  {char: 'U', word: 'Umbrella', pronunciation: 'U for Umbrella', category: 'english', lang: 'en'},
  {char: 'V', word: 'Van', pronunciation: 'V for Van', category: 'english', lang: 'en'},
  {char: 'W', word: 'Watch', pronunciation: 'W for Watch', category: 'english', lang: 'en'},
  {char: 'X', word: 'Xylophone', pronunciation: 'X for Xylophone', category: 'english', lang: 'en'},
  {char: 'Y', word: 'Yo-Yo', pronunciation: 'Y for Yo-Yo', category: 'english', lang: 'en'},
  {char: 'Z', word: 'Zebra', pronunciation: 'Z for Zebra', category: 'english', lang: 'en'},
];

export const NUMBERS_LIST: LetterCard[] = [
  {char: '১', word: 'এক (One)', pronunciation: 'এক', category: 'numbers', lang: 'bn', hintCount: 1},
  {char: '২', word: 'দুই (Two)', pronunciation: 'দুই', category: 'numbers', lang: 'bn', hintCount: 2},
  {char: '৩', word: 'তিন (Three)', pronunciation: 'তিন', category: 'numbers', lang: 'bn', hintCount: 3},
  {char: '৪', word: 'চার (Four)', pronunciation: 'চার', category: 'numbers', lang: 'bn', hintCount: 4},
  {char: '৫', word: 'পাঁচ (Five)', pronunciation: 'পাঁচ', category: 'numbers', lang: 'bn', hintCount: 5},
  {char: '৬', word: 'ছয় (Six)', pronunciation: 'ছয়', category: 'numbers', lang: 'bn', hintCount: 6},
  {char: '৭', word: 'সাত (Seven)', pronunciation: 'সাত', category: 'numbers', lang: 'bn', hintCount: 7},
  {char: '৮', word: 'আট (Eight)', pronunciation: 'আট', category: 'numbers', lang: 'bn', hintCount: 8},
  {char: '৯', word: 'নয় (Nine)', pronunciation: 'নয়', category: 'numbers', lang: 'bn', hintCount: 9},
  {char: '১০', word: 'দশ (Ten)', pronunciation: 'দশ', category: 'numbers', lang: 'bn', hintCount: 10},
  {char: '1', word: 'One (এক)', pronunciation: 'One', category: 'numbers', lang: 'en', hintCount: 1},
  {char: '2', word: 'Two (দুই)', pronunciation: 'Two', category: 'numbers', lang: 'en', hintCount: 2},
  {char: '3', word: 'Three (তিন)', pronunciation: 'Three', category: 'numbers', lang: 'en', hintCount: 3},
  {char: '4', word: 'Four (চার)', pronunciation: 'Four', category: 'numbers', lang: 'en', hintCount: 4},
  {char: '5', word: 'Five (পাঁচ)', pronunciation: 'Five', category: 'numbers', lang: 'en', hintCount: 5},
  {char: '6', word: 'Six (ছয়)', pronunciation: 'Six', category: 'numbers', lang: 'en', hintCount: 6},
  {char: '7', word: 'Seven (সাত)', pronunciation: 'Seven', category: 'numbers', lang: 'en', hintCount: 7},
  {char: '8', word: 'Eight (আট)', pronunciation: 'Eight', category: 'numbers', lang: 'en', hintCount: 8},
  {char: '9', word: 'Nine (নয়)', pronunciation: 'Nine', category: 'numbers', lang: 'en', hintCount: 9},
  {char: '10', word: 'Ten (দশ)', pronunciation: 'Ten', category: 'numbers', lang: 'en', hintCount: 10},
];

export const TRACING_TEMPLATES: string[] = [
  'অ', 'আ', 'ই', 'ঈ', 'উ', 'ক', 'খ', 'গ', 'ঘ', 'চ', 'ছ', 'জ', 'ম', 'ব',
  'A', 'B', 'C', 'D', 'E', 'M', 'S',
  '১', '২', '৩', '৪', '৫', '1', '2', '3',
];
