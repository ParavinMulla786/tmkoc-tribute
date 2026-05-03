export const characters = [
  // GADA FAMILY
  {
    name: "Jethalal",
    fullName: "Jethalal Champaklal Gada",
    emoji: "🛒",
    image: "data:image/jpeg;base64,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",
    famousLine: "Aye Pagal Aurat!",
    role: "Owner of Gada Electronics",
    group: "Family",
    personality: "Funny, emotional, easily stressed but kind-hearted",
    funFact: "Afraid of Bapuji more than business losses 😄",
    color: "#FF6B6B"
  },
  {
    name: "Daya",
    fullName: "Daya Jethalal Gada",
    emoji: "💃",
    image: "/images/daya.png",
    famousLine: "Hey Maa, Mataji!",
    role: "Homemaker",
    group: "Family",
    personality: "Energetic, innocent, always positive",
    funFact: "Garba queen of Gokuldham 💃",
    color: "#F472B6"
  },
  {
    name: "Bapuji",
    fullName: "Champaklal Jayantilal Gada",
    emoji: "👴",
    image: "/images/bapuji.png",
    famousLine: "Hey Maa Mataji!",
    role: "Elder & Moral Guide",
    group: "Family",
    personality: "Strict, disciplined, wise",
    funFact: "Gives life lessons in every situation",
    color: "#FACC15"
  },
  {
    name: "Tapu",
    fullName: "Tipendra Jethalal Gada",
    emoji: "👦",
    image: "/images/tapu.png",
    famousLine: "Tapu Sena rocks!",
    role: "Tapu Sena Leader",
    group: "Tapu Sena",
    personality: "Smart, mischievous, responsible",
    funFact: "Mastermind behind most society chaos 😆",
    color: "#6366F1"
  },

  // MEHTA FAMILY
  {
    name: "Taarak Mehta",
    fullName: "Taarak Mehta",
    emoji: "✍️",
    image: "/images/taarak.png",
    famousLine: "Yeh baat bilkul sahi hai!",
    role: "Writer",
    group: "Family",
    personality: "Calm, intelligent, problem solver",
    funFact: "Jethalal’s official fire brigade 🚒",
    color: "#22C55E"
  },
  {
    name: "Anjali",
    fullName: "Anjali Taarak Mehta",
    emoji: "🥗",
    image: "/images/anjali.png",
    famousLine: "Diet follow karo!",
    role: "Diet Expert",
    group: "Family",
    personality: "Caring, strict about health",
    funFact: "Forces Taarak to eat diet food always 😅",
    color: "#84CC16"
  },

  // IYER FAMILY
  {
    name: "Babita",
    fullName: "Babita Iyer",
    emoji: "💃",
    image: "/images/babita.png",
    famousLine: "Jethalal ji!",
    role: "Neighbor",
    group: "Family",
    personality: "Elegant, intelligent, friendly",
    funFact: "Jethalal’s biggest crush 😄",
    color: "#F59E0B"
  },
  {
    name: "Iyer",
    fullName: "Krishnan Iyer",
    emoji: "🔬",
    image: "/images/iyer.png",
    famousLine: "Jethalal!",
    role: "Scientist",
    group: "Family",
    personality: "Serious, intelligent, possessive",
    funFact: "Always suspicious of Jethalal 😂",
    color: "#06B6D4"
  },

  // SODHI FAMILY
  {
    name: "Sodhi",
    fullName: "Roshan Singh Sodhi",
    emoji: "🤪",
    image: "/images/sodhi.png",
    famousLine: "Balle balle!",
    role: "Garage Owner",
    group: "Family",
    personality: "Energetic, party lover",
    funFact: "Ready to celebrate anytime 🍻",
    color: "#34D399"
  },
  {
    name: "Roshan",
    fullName: "Roshan Sodhi",
    emoji: "😊",
    image: "/images/roshan.png",
    famousLine: "Sodhi ji!",
    role: "Homemaker",
    group: "Family",
    personality: "Calm, caring",
    funFact: "Controls Sodhi’s party mood 😄",
    color: "#A78BFA"
  },

  // OTHERS
  {
    name: "Popatlal",
    fullName: "Popatlal Pandey",
    emoji: "😟",
    image: "/images/popatlal.png",
    famousLine: "Meri shaadi kab hogi?",
    role: "Journalist",
    group: "Society",
    personality: "Emotional, impatient",
    funFact: "Still searching for bride 😭",
    color: "#FB923C"
  },
  {
    name: "Madhavi",
    fullName: "Madhavi Bhide",
    emoji: "🧺",
    image: "/images/madhavi.png",
    famousLine: "Aachar papad le lo!",
    role: "Businesswoman",
    group: "Family",
    personality: "Hardworking, supportive",
    funFact: "Runs home business efficiently",
    color: "#F472B6"
  },
  {
    name: "Bhide",
    fullName: "Atmaram Tukaram Bhide",
    emoji: "📚",
    image: "/images/bhide.png",
    famousLine: "Main ekmev secretary hoon!",
    role: "Society Secretary",
    group: "Family",
    personality: "Strict, disciplined",
    funFact: "Very proud of being secretary 😂",
    color: "#60A5FA"
  },

  // TAPU SENA
  {
    name: "Sonu",
    fullName: "Sonalika Bhide",
    emoji: "👧",
    image: "/images/sonu.png",
    famousLine: "Tapu!",
    role: "Student",
    group: "Tapu Sena",
    personality: "Smart, responsible",
    funFact: "Voice of logic in Tapu Sena",
    color: "#F9A8D4"
  },
  {
    name: "Goli",
    fullName: "Goli",
    emoji: "🍔",
    image: "/images/goli.png",
    famousLine: "Khana!",
    role: "Food Lover",
    group: "Tapu Sena",
    personality: "Funny, foodie",
    funFact: "Always hungry 😂",
    color: "#FBBF24"
  },
  {
    name: "Pinku",
    fullName: "Pinku",
    emoji: "😎",
    image: "/images/pinku.png",
    famousLine: "Cool!",
    role: "Student",
    group: "Tapu Sena",
    personality: "Chill, friendly",
    funFact: "Mystery parents 🤔",
    color: "#A78BFA"
  }
];