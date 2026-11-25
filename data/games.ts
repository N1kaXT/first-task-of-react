export type Genre = "Action" | "Puzzle" | "Racing" | "RPG" | "Sport";

export type Game = {
  id: number;
  title: string;
  genre: Genre;
  rating: number;
  emoji: string;
  gradient: string; // Tailwind-ის კლასები
  description: string;
};

export const games: Game[] = [
  {
    id: 1,
    title: "Star Runner",
    genre: "Action",
    rating: 4.8,
    emoji: "🚀",
    gradient: "from-violet-600 to-fuchsia-600",
    description: "გაფრინდი ვარსკვლავებს შორის, აარიდე ასტეროიდები და შეაგროვე ენერგია.",
  },
  {
    id: 2,
    title: "Brain Maze",
    genre: "Puzzle",
    rating: 4.5,
    emoji: "🧩",
    gradient: "from-pink-600 to-rose-500",
    description: "იპოვე გზა ლაბირინთში. ყოველი დონე წინაზე უფრო რთულია.",
  },
  {
    id: 3,
    title: "Turbo Drift",
    genre: "Racing",
    rating: 4.6,
    emoji: "🏎️",
    gradient: "from-teal-600 to-emerald-500",
    description: "ისწავლე დრიფტი და გაუსწარი მეტოქეებს ქალაქის ტრასებზე.",
  },
  {
    id: 4,
    title: "Dragon Keep",
    genre: "RPG",
    rating: 4.9,
    emoji: "🐉",
    gradient: "from-amber-600 to-orange-500",
    description: "დაიცავი ციხესიმაგრე დრაკონისგან და გახდი ლეგენდარული გმირი.",
  },
  {
    id: 5,
    title: "Pixel Kick",
    genre: "Sport",
    rating: 4.2,
    emoji: "⚽",
    gradient: "from-green-600 to-lime-500",
    description: "პიქსელური ფეხბურთი მეგობართან ერთად ერთ ეკრანზე.",
  },
  {
    id: 6,
    title: "Ninja Dash",
    genre: "Action",
    rating: 4.4,
    emoji: "🥷",
    gradient: "from-slate-600 to-indigo-600",
    description: "გადახტი სახურავებზე, დაიმალე ჩრდილებში და შეასრულე მისია.",
  },
  {
    id: 7,
    title: "Word Wizard",
    genre: "Puzzle",
    rating: 4.3,
    emoji: "🔤",
    gradient: "from-sky-600 to-blue-500",
    description: "შეადგინე სიტყვები ასოებისგან და გახდი სიტყვების ჯადოქარი.",
  },
  {
    id: 8,
    title: "Sky Racers",
    genre: "Racing",
    rating: 4.1,
    emoji: "✈️",
    gradient: "from-cyan-600 to-sky-500",
    description: "იფრინე ღრუბლებს შორის და გაიარე რგოლები რაც შეიძლება სწრაფად.",
  },
  {
    id: 9,
    title: "Mystic Quest",
    genre: "RPG",
    rating: 4.7,
    emoji: "🧙",
    gradient: "from-purple-600 to-indigo-500",
    description: "იმოგზაურე ჯადოსნურ სამყაროში, შეაგროვე შელოცვები და დაამარცხე ბოროტი.",
  },
  {
    id: 10,
    title: "Hoop Stars",
    genre: "Sport",
    rating: 4.0,
    emoji: "🏀",
    gradient: "from-orange-600 to-red-500",
    description: "კალათბურთის ტურნირი: დაარტყი სამქულიანები და მოიგე თასი.",
  },
];