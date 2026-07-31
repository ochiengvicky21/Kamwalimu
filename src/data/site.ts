export const site = {
  name: "Abila Kamwalimu Hotel",
  shortName: "Abila Kamwalimu",
  tagline: "Great food. Warm hospitality. Right here in Homa Bay.",
  town: "Homa Bay Town, Kenya",
  phone: "+254 729 288 984",
  phoneHref: "tel:+254729288984",
  email: "malakioloo@gmail.com",
  whatsapp: "254742676542",
  hours: "Open daily, 24 hours",
  rating: "4.1",
  mapEmbed:
    "https://www.google.com/maps?q=Homa%20Bay%20Town%2C%20Kenya&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Homa+Bay+Town+Kenya",
  socials: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61592112063480" },
    { label: "TikTok", href: "https://tiktok.com/@kamwalimu.hotel" },
  ],
} as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/gallery", label: "Gallery" },
  { to: "/events", label: "Events" },
  { to: "/contact", label: "Contact" },
] as const;

export type MenuCategory =
  | "nyama-choma"
  | "fish"
  | "chicken"
  | "traditional"
  | "juices"
  | "snacks";

export const menuCategories: { id: MenuCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "nyama-choma", label: "Nyama Choma" },
  { id: "fish", label: "Fish" },
  { id: "chicken", label: "Chicken" },
  { id: "traditional", label: "Traditional Meals" },
  { id: "juices", label: "Juices" },
  { id: "snacks", label: "Snacks" },
];

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  image: string;
};

export const menuItems: MenuItem[] = [
  {
    name: "Nyama Choma",
    description: "Slow roasted goat or beef served with kachumbari and ugali.",
    price: "KSh 350",
    category: "nyama-choma",
    image: "/images/menu/nyama-choma.webp",
  },
  {
    name: "Mbuzi Fry",
    description: "Tender goat meat cooked with traditional spices.",
    price: "KSh 400",
    category: "nyama-choma",
    image: "/images/menu/roasted-mbuzi.webp",
  },
  {
    name: "Whole Fried Tilapia",
    description: "Fresh Lake Victoria tilapia served with ugali.",
    price: "KSh 800",
    category: "fish",
    image: "/images/menu/fish.webp",
  },
  {
    name: "Boiled Fish",
    description: "Traditional Luo style boiled fish.",
    price: "KSh 850",
    category: "fish",
    image: "/images/menu/boiled-fish.webp",
  },
  {
    name: "Chicken Fry",
    description: "Golden fried chicken served with chips.",
    price: "KSh 350",
    category: "chicken",
    image: "/images/menu/chicken.webp",
  },
  {
    name: "Wet Fry Chicken",
    description: "Chicken cooked in a rich tomato gravy.",
    price: "KSh 400",
    category: "chicken",
    image: "/images/menu/img_1648.webp",
  },
  {
    name: "Ugali & Mboga Kienyeji",
    description: "A classic Kenyan favourite.",
    price: "KSh 150",
    category: "traditional",
    image: "/images/menu/local.webp",
  },
  {
    name: "Ugali + Stew",
    description: "Traditional home-style beef stew.",
    price: "KSh 200",
    category: "traditional",
    image: "/images/menu/beef.webp",
  },
  {
    name: "Mango Juice",
    description: "Freshly blended.",
    price: "KSh 100",
    category: "juices",
    image: "/images/menu/juice.webp",
  },
  {
    name: "Passion Juice",
    description: "Fresh tropical flavour.",
    price: "KSh 100",
    category: "juices",
    image: "/images/menu/drinks.webp",
  },
  {
    name: "Mixed Fruit Juice",
    description: "Mango, pineapple and passion.",
    price: "KSh 150",
    category: "juices",
    image: "/images/menu/img_1651.webp",
  },
  {
    name: "Bhajia",
    description: "Flavourful fried potato wedges prepared by our chefs.",
    price: "From KSh 100",
    category: "snacks",
    image: "/images/menu/bhajia.webp",
  },
  {
    name: "Mtura",
    description: "A popular Kenyan street food served with kachumbari.",
    price: "KSh 100",
    category: "snacks",
    image: "/images/menu/mtura.webp",
  },
];

export const chefSpecials = [
  {
    name: "Boiled Tilapia",
    description:
      "Whole Lake Victoria tilapia brought to a slow, low boil with carefully selected ingredients. Served with ugali, greens and fresh juice.",
    price: "KSh 850",
    image: "/images/menu/ugali-fish.webp",
  },
  {
    name: "Platter for 2",
    description: "Nyama choma, chicken, fries, chapati / rice / ugali and salad.",
    price: "KSh 1,200",
    image: "/images/menu/chef-special.webp",
  },
  {
    name: "Platter for 4",
    description:
      "Fish, chicken, goat meat, beef, samosa, chapati, rice, pilau, potato wedges, chips masala, juice and dessert.",
    price: "KSh 2,500",
    image: "/images/menu/choma.webp",
  },
];

export const galleryImages = [
  { src: "/images/gallery/1.webp", alt: "Dining area at Abila Kamwalimu Hotel" },
  { src: "/images/gallery/2.webp", alt: "Freshly prepared meal served at the restaurant" },
  { src: "/images/gallery/3.webp", alt: "Guests enjoying a meal together" },
  { src: "/images/gallery/4.webp", alt: "Grilled nyama choma platter" },
  { src: "/images/gallery/5.webp", alt: "Restaurant interior seating" },
  { src: "/images/gallery/6.webp", alt: "Fresh fish dish plated with ugali" },
  { src: "/images/gallery/7.webp", alt: "Outdoor dining space" },
  { src: "/images/gallery/8.webp", alt: "Drinks and juices served at the bar" },
  { src: "/images/gallery/9.webp", alt: "Team preparing food in the kitchen" },
];

export const eventTypes = [
  {
    title: "Birthday Celebrations",
    description:
      "Enjoy a delicious meal with your loved ones in a warm and welcoming environment.",
    image: "/images/events/birthday.webp",
  },
  {
    title: "Family Dining",
    description: "A comfortable place to enjoy quality time with family and friends.",
    image: "/images/events/family.webp",
  },
  {
    title: "Business Lunches",
    description: "Meet clients or colleagues over freshly prepared meals.",
    image: "/images/events/business.webp",
  },
];

export const conferenceFacilities = [
  "Projector",
  "Whiteboard",
  "Stationery",
  "Wi-Fi",
  "Tea Break",
  "Lunch",
  "Breakfast",
] as const;

export const conferenceHalls = [
  "Small Meeting Room",
  "Medium Conference Hall",
  "Large Conference Hall",
] as const;
