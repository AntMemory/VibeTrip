import type { HolidayPackage, PackageSearchAdapter } from "@/lib/types";

type PackageSeed = Omit<HolidayPackage, "currency" | "totalPrice"> & {
  currency?: string;
};

function createPackage(seed: PackageSeed): HolidayPackage {
  return {
    ...seed,
    currency: seed.currency ?? "EUR",
    totalPrice: seed.pricePerPerson * 2
  };
}

export const mockPackages: HolidayPackage[] = [
  createPackage({
    id: "barcelona-gothic-value",
    destination: "Barcelona",
    title: "Gothic Quarter City Break",
    imageUrl: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 485,
    nights: 4,
    hotel: {
      name: "Hotel Arc La Rambla",
      stars: 3,
      rating: 4.2,
      area: "Gothic Quarter",
      board: "breakfast",
      amenities: ["breakfast", "central", "walkable", "air-conditioning"],
      styleTags: ["clean-budget", "central", "city"]
    },
    flight: {
      airline: "Vueling",
      departureAirport: "AMS",
      arrivalAirport: "BCN",
      outboundTime: "09:15",
      returnTime: "18:40",
      stops: 0,
      durationHours: 2.25,
      baggageIncluded: false
    },
    transfer: { type: "aerobus", minutes: 35, included: false },
    vibeTags: ["cultural", "foodie", "sunny", "budget"],
    settingTags: ["city", "historic-center"],
    atmosphereTags: ["lively", "social"],
    pros: ["Excellent walking base", "Breakfast included", "Direct flights"],
    cons: ["Rooms are compact", "No checked baggage included"]
  }),
  createPackage({
    id: "barcelona-beach-boutique",
    destination: "Barcelona",
    title: "Barceloneta Boutique Beach Stay",
    imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 945,
    nights: 5,
    hotel: {
      name: "H10 Port Vell",
      stars: 4,
      rating: 4.6,
      area: "Port Vell",
      board: "breakfast",
      amenities: ["rooftop-pool", "breakfast", "central", "near-beach"],
      styleTags: ["boutique", "central", "beachfront"]
    },
    flight: {
      airline: "KLM",
      departureAirport: "AMS",
      arrivalAirport: "BCN",
      outboundTime: "12:10",
      returnTime: "20:25",
      stops: 0,
      durationHours: 2.2,
      baggageIncluded: true
    },
    transfer: { type: "private car", minutes: 25, included: true },
    vibeTags: ["romantic", "foodie", "sunny", "luxurious"],
    settingTags: ["beach", "city"],
    atmosphereTags: ["relaxed", "premium", "romantic"],
    pros: ["Stylish rooftop pool", "Baggage and transfer included", "Close to beach and old town"],
    cons: ["Higher price for Barcelona", "Beach area can be busy"]
  }),
  createPackage({
    id: "ibiza-san-antonio-party",
    destination: "Ibiza",
    title: "San Antonio Sunset Week",
    imageUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 725,
    nights: 5,
    hotel: {
      name: "INNSiDE Ibiza Beach",
      stars: 4,
      rating: 4.3,
      area: "San Antonio Bay",
      board: "breakfast",
      amenities: ["pool", "beach-club", "breakfast", "sea-view"],
      styleTags: ["resort", "beachfront", "social"]
    },
    flight: {
      airline: "Transavia",
      departureAirport: "AMS",
      arrivalAirport: "IBZ",
      outboundTime: "16:35",
      returnTime: "22:10",
      stops: 0,
      durationHours: 2.55,
      baggageIncluded: false
    },
    transfer: { type: "shared shuttle", minutes: 30, included: true },
    vibeTags: ["nightlife", "sunny", "beach", "party"],
    settingTags: ["beach", "island", "resort"],
    atmosphereTags: ["party", "social", "lively"],
    pros: ["Strong nightlife access", "Beachfront energy", "Shared transfer included"],
    cons: ["Late return flight", "Not the quietest area"]
  }),
  createPackage({
    id: "ibiza-santa-eulalia-wellness",
    destination: "Ibiza",
    title: "Santa Eulalia Wellness Escape",
    imageUrl: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 1285,
    nights: 6,
    hotel: {
      name: "Aguas de Ibiza Grand Luxe",
      stars: 5,
      rating: 4.7,
      area: "Santa Eulalia",
      board: "breakfast",
      amenities: ["spa", "yoga", "rooftop", "breakfast", "sea-view"],
      styleTags: ["luxury", "boutique", "wellness", "adults-only"]
    },
    flight: {
      airline: "KLM",
      departureAirport: "AMS",
      arrivalAirport: "IBZ",
      outboundTime: "10:45",
      returnTime: "19:25",
      stops: 0,
      durationHours: 2.55,
      baggageIncluded: true
    },
    transfer: { type: "private car", minutes: 25, included: true },
    vibeTags: ["wellness", "luxurious", "romantic", "sunny"],
    settingTags: ["beach", "island", "resort"],
    atmosphereTags: ["quiet", "premium", "relaxed", "romantic"],
    pros: ["Excellent spa facilities", "Quiet side of Ibiza", "Baggage and private transfer included"],
    cons: ["Premium price", "Less convenient for club nights"]
  }),
  createPackage({
    id: "mallorca-alcudia-family",
    destination: "Mallorca",
    title: "Alcudia Family All Inclusive",
    imageUrl: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 815,
    nights: 7,
    hotel: {
      name: "Zafiro Tropic",
      stars: 4,
      rating: 4.4,
      area: "Port d'Alcudia",
      board: "all-inclusive",
      amenities: ["kids-club", "water-slides", "pool", "all-inclusive", "family-friendly"],
      styleTags: ["resort", "all-inclusive", "family-friendly"]
    },
    flight: {
      airline: "Transavia",
      departureAirport: "AMS",
      arrivalAirport: "PMI",
      outboundTime: "08:20",
      returnTime: "15:15",
      stops: 0,
      durationHours: 2.4,
      baggageIncluded: true
    },
    transfer: { type: "shared shuttle", minutes: 55, included: true },
    vibeTags: ["family", "sunny", "beach", "relaxed"],
    settingTags: ["beach", "island", "resort"],
    atmosphereTags: ["family-friendly", "relaxed", "social"],
    pros: ["Family facilities are strong", "All inclusive keeps costs predictable", "Direct daytime flights"],
    cons: ["Transfer is close to an hour", "Large resort feel"]
  }),
  createPackage({
    id: "mallorca-deia-romance",
    destination: "Mallorca",
    title: "Deia Mountain Romance",
    imageUrl: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 1535,
    nights: 5,
    hotel: {
      name: "La Residencia, A Belmond Hotel",
      stars: 5,
      rating: 4.8,
      area: "Deia",
      board: "breakfast",
      amenities: ["spa", "fine-dining", "mountain-view", "pool", "breakfast"],
      styleTags: ["luxury", "boutique", "romantic"]
    },
    flight: {
      airline: "KLM",
      departureAirport: "AMS",
      arrivalAirport: "PMI",
      outboundTime: "11:50",
      returnTime: "17:30",
      stops: 0,
      durationHours: 2.4,
      baggageIncluded: true
    },
    transfer: { type: "private car", minutes: 45, included: true },
    vibeTags: ["romantic", "luxurious", "wellness", "cultural"],
    settingTags: ["mountains", "island", "forest"],
    atmosphereTags: ["romantic", "quiet", "premium", "relaxed"],
    pros: ["Exceptional hotel quality", "Beautiful mountain setting", "Private transfer included"],
    cons: ["Expensive", "Not beachfront"]
  }),
  createPackage({
    id: "lisbon-alfama-culture",
    destination: "Lisbon",
    title: "Alfama Culture and Foodie Break",
    imageUrl: "https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 565,
    nights: 4,
    hotel: {
      name: "Hotel Convento do Salvador",
      stars: 3,
      rating: 4.5,
      area: "Alfama",
      board: "breakfast",
      amenities: ["breakfast", "central", "historic-building", "walkable"],
      styleTags: ["boutique", "central", "historic-center"]
    },
    flight: {
      airline: "TAP Air Portugal",
      departureAirport: "AMS",
      arrivalAirport: "LIS",
      outboundTime: "07:40",
      returnTime: "14:35",
      stops: 0,
      durationHours: 3.05,
      baggageIncluded: false
    },
    transfer: { type: "metro", minutes: 35, included: false },
    vibeTags: ["cultural", "foodie", "romantic", "budget"],
    settingTags: ["city", "historic-center"],
    atmosphereTags: ["lively", "romantic", "social"],
    pros: ["Charming historic location", "Great food nearby", "Strong hotel rating for price"],
    cons: ["Hilly streets", "Checked baggage costs extra"]
  }),
  createPackage({
    id: "lisbon-cascais-relaxed",
    destination: "Lisbon",
    title: "Cascais Coast Slow Weekend",
    imageUrl: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 875,
    nights: 5,
    hotel: {
      name: "Pestana Cidadela Cascais",
      stars: 5,
      rating: 4.4,
      area: "Cascais Marina",
      board: "breakfast",
      amenities: ["pool", "breakfast", "marina-view", "spa", "near-beach"],
      styleTags: ["luxury", "boutique", "beachfront"]
    },
    flight: {
      airline: "KLM",
      departureAirport: "AMS",
      arrivalAirport: "LIS",
      outboundTime: "13:15",
      returnTime: "18:20",
      stops: 0,
      durationHours: 3.0,
      baggageIncluded: true
    },
    transfer: { type: "train plus taxi", minutes: 55, included: false },
    vibeTags: ["sunny", "romantic", "wellness", "foodie"],
    settingTags: ["beach", "city"],
    atmosphereTags: ["relaxed", "quiet", "premium"],
    pros: ["Coastal base with Lisbon access", "Baggage included", "Good for slow mornings"],
    cons: ["Longer airport transfer", "Not in central Lisbon"]
  }),
  createPackage({
    id: "antalya-lara-family",
    destination: "Antalya",
    title: "Lara Beach Resort Week",
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 940,
    nights: 7,
    hotel: {
      name: "Liberty Hotels Lara",
      stars: 5,
      rating: 4.6,
      area: "Lara Beach",
      board: "all-inclusive",
      amenities: ["all-inclusive", "kids-club", "water-park", "beachfront", "spa"],
      styleTags: ["resort", "all-inclusive", "family-friendly", "beachfront"]
    },
    flight: {
      airline: "SunExpress",
      departureAirport: "AMS",
      arrivalAirport: "AYT",
      outboundTime: "10:30",
      returnTime: "16:45",
      stops: 0,
      durationHours: 3.8,
      baggageIncluded: true
    },
    transfer: { type: "shared shuttle", minutes: 25, included: true },
    vibeTags: ["sunny", "family", "relaxed", "beach"],
    settingTags: ["beach", "resort"],
    atmosphereTags: ["family-friendly", "relaxed", "social"],
    pros: ["All inclusive beachfront value", "Short transfer", "Good for families"],
    cons: ["Large resort atmosphere", "Less cultural than old town stays"]
  }),
  createPackage({
    id: "antalya-kaleici-culture",
    destination: "Antalya",
    title: "Kaleici Boutique Old Town",
    imageUrl: "https://images.unsplash.com/photo-1595877244574-e90ce41ce089?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 650,
    nights: 5,
    hotel: {
      name: "Tuvana Hotel",
      stars: 4,
      rating: 4.4,
      area: "Kaleici",
      board: "breakfast",
      amenities: ["historic-building", "courtyard-pool", "breakfast", "central"],
      styleTags: ["boutique", "central", "historic-center"]
    },
    flight: {
      airline: "Pegasus",
      departureAirport: "AMS",
      arrivalAirport: "AYT",
      outboundTime: "06:20",
      returnTime: "23:35",
      stops: 1,
      durationHours: 5.8,
      baggageIncluded: false
    },
    transfer: { type: "taxi", minutes: 25, included: false },
    vibeTags: ["cultural", "foodie", "sunny", "budget"],
    settingTags: ["city", "historic-center", "beach"],
    atmosphereTags: ["lively", "social"],
    pros: ["Atmospheric old town base", "Good price for a boutique stay", "Beach is still reachable"],
    cons: ["One stop flight", "Early outbound and late return"]
  }),
  createPackage({
    id: "crete-elounda-luxury",
    destination: "Crete",
    title: "Elounda Luxury Bay Retreat",
    imageUrl: "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 1410,
    nights: 7,
    hotel: {
      name: "Domes of Elounda",
      stars: 5,
      rating: 4.7,
      area: "Elounda",
      board: "half-board",
      amenities: ["private-beach", "spa", "kids-club", "half-board", "sea-view"],
      styleTags: ["luxury", "resort", "beachfront", "family-friendly"]
    },
    flight: {
      airline: "Aegean",
      departureAirport: "AMS",
      arrivalAirport: "HER",
      outboundTime: "09:50",
      returnTime: "19:10",
      stops: 1,
      durationHours: 5.4,
      baggageIncluded: true
    },
    transfer: { type: "private car", minutes: 60, included: true },
    vibeTags: ["luxurious", "sunny", "wellness", "family"],
    settingTags: ["beach", "island", "resort"],
    atmosphereTags: ["premium", "relaxed", "family-friendly"],
    pros: ["Top-tier resort quality", "Half board and baggage included", "Private transfer included"],
    cons: ["One stop flight", "Longer transfer from Heraklion"]
  }),
  createPackage({
    id: "crete-chania-value",
    destination: "Crete",
    title: "Chania Old Harbour Value Stay",
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 590,
    nights: 6,
    hotel: {
      name: "Porto Veneziano Hotel",
      stars: 3,
      rating: 4.6,
      area: "Old Venetian Harbour",
      board: "breakfast",
      amenities: ["breakfast", "central", "harbour-view", "walkable"],
      styleTags: ["boutique", "central", "historic-center"]
    },
    flight: {
      airline: "Transavia",
      departureAirport: "AMS",
      arrivalAirport: "CHQ",
      outboundTime: "14:05",
      returnTime: "21:05",
      stops: 0,
      durationHours: 3.45,
      baggageIncluded: false
    },
    transfer: { type: "taxi", minutes: 25, included: false },
    vibeTags: ["cultural", "foodie", "sunny", "budget"],
    settingTags: ["island", "historic-center", "beach"],
    atmosphereTags: ["relaxed", "lively", "romantic"],
    pros: ["Direct flight", "Excellent rating for price", "Old harbour location"],
    cons: ["No checked baggage", "Not a resort stay"]
  }),
  createPackage({
    id: "dubai-marina-luxe",
    destination: "Dubai",
    title: "Dubai Marina Luxury Skyline",
    imageUrl: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 1645,
    nights: 5,
    hotel: {
      name: "Address Beach Resort",
      stars: 5,
      rating: 4.8,
      area: "Dubai Marina",
      board: "breakfast",
      amenities: ["infinity-pool", "spa", "beachfront", "breakfast", "skyline-view"],
      styleTags: ["luxury", "resort", "beachfront", "central"]
    },
    flight: {
      airline: "Emirates",
      departureAirport: "AMS",
      arrivalAirport: "DXB",
      outboundTime: "14:30",
      returnTime: "08:15",
      stops: 0,
      durationHours: 6.7,
      baggageIncluded: true
    },
    transfer: { type: "private car", minutes: 35, included: true },
    vibeTags: ["luxurious", "sunny", "wellness", "nightlife"],
    settingTags: ["beach", "city", "resort"],
    atmosphereTags: ["premium", "lively", "social"],
    pros: ["Excellent hotel quality", "Direct Emirates flights", "Beach and skyline in one stay"],
    cons: ["Luxury pricing", "Return flight leaves in the morning"]
  }),
  createPackage({
    id: "dubai-al-seef-value",
    destination: "Dubai",
    title: "Al Seef Culture and Creek Stay",
    imageUrl: "https://images.unsplash.com/photo-1526495124232-a04e1849168c?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 825,
    nights: 5,
    hotel: {
      name: "Al Seef Heritage Hotel",
      stars: 4,
      rating: 4.5,
      area: "Dubai Creek",
      board: "breakfast",
      amenities: ["breakfast", "historic-style", "creek-view", "central"],
      styleTags: ["boutique", "central", "historic-center"]
    },
    flight: {
      airline: "Pegasus",
      departureAirport: "AMS",
      arrivalAirport: "DXB",
      outboundTime: "11:20",
      returnTime: "02:15",
      stops: 1,
      durationHours: 10.5,
      baggageIncluded: true
    },
    transfer: { type: "taxi", minutes: 20, included: false },
    vibeTags: ["cultural", "foodie", "sunny", "budget"],
    settingTags: ["city", "historic-center"],
    atmosphereTags: ["relaxed", "social"],
    pros: ["More character than a standard tower hotel", "Good Dubai price", "Baggage included"],
    cons: ["One stop flight", "Very late return departure"]
  }),
  createPackage({
    id: "bali-ubud-wellness",
    destination: "Bali",
    title: "Ubud Jungle Wellness Reset",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 1325,
    nights: 8,
    hotel: {
      name: "Alaya Resort Ubud",
      stars: 5,
      rating: 4.7,
      area: "Ubud",
      board: "breakfast",
      amenities: ["spa", "yoga", "rice-field-view", "breakfast", "pool"],
      styleTags: ["luxury", "boutique", "wellness"]
    },
    flight: {
      airline: "Qatar Airways",
      departureAirport: "AMS",
      arrivalAirport: "DPS",
      outboundTime: "15:35",
      returnTime: "00:40",
      stops: 1,
      durationHours: 17.2,
      baggageIncluded: true
    },
    transfer: { type: "private car", minutes: 80, included: true },
    vibeTags: ["tropical", "wellness", "romantic", "adventurous"],
    settingTags: ["forest", "island"],
    atmosphereTags: ["quiet", "relaxed", "romantic"],
    pros: ["Restorative jungle setting", "Private transfer included", "Strong wellness fit"],
    cons: ["Long one stop journey", "Not near the beach"]
  }),
  createPackage({
    id: "bali-seminyak-social",
    destination: "Bali",
    title: "Seminyak Beach and Nightlife",
    imageUrl: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 1180,
    nights: 8,
    hotel: {
      name: "The Haven Bali Seminyak",
      stars: 4,
      rating: 4.2,
      area: "Seminyak",
      board: "breakfast",
      amenities: ["pool", "breakfast", "near-beach", "spa", "central"],
      styleTags: ["resort", "central", "beachfront"]
    },
    flight: {
      airline: "Turkish Airlines",
      departureAirport: "AMS",
      arrivalAirport: "DPS",
      outboundTime: "18:15",
      returnTime: "21:30",
      stops: 1,
      durationHours: 18.0,
      baggageIncluded: true
    },
    transfer: { type: "private car", minutes: 35, included: true },
    vibeTags: ["tropical", "nightlife", "beach", "foodie"],
    settingTags: ["beach", "island", "resort"],
    atmosphereTags: ["social", "lively", "party"],
    pros: ["Great for restaurants and beach clubs", "Baggage and transfer included", "Good Bali price"],
    cons: ["Long one stop journey", "Busy area"]
  }),
  createPackage({
    id: "amsterdam-canal-culture",
    destination: "Amsterdam",
    title: "Canal Ring Culture Weekend",
    imageUrl: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 430,
    nights: 3,
    hotel: {
      name: "The Hoxton Amsterdam",
      stars: 4,
      rating: 4.5,
      area: "Canal Ring",
      board: "room-only",
      amenities: ["central", "design", "restaurant", "walkable"],
      styleTags: ["boutique", "central", "city"]
    },
    flight: {
      airline: "KLM",
      departureAirport: "LHR",
      arrivalAirport: "AMS",
      outboundTime: "10:15",
      returnTime: "17:45",
      stops: 0,
      durationHours: 1.25,
      baggageIncluded: false
    },
    transfer: { type: "train", minutes: 25, included: false },
    vibeTags: ["cultural", "foodie", "romantic", "city"],
    settingTags: ["city", "historic-center"],
    atmosphereTags: ["lively", "social", "romantic"],
    pros: ["Stylish central base", "Short direct flight", "Great museum and food access"],
    cons: ["Room only", "Amsterdam hotels price high on weekends"]
  }),
  createPackage({
    id: "amsterdam-noord-creative",
    destination: "Amsterdam",
    title: "Amsterdam Noord Creative Stay",
    imageUrl: "https://images.unsplash.com/photo-1576924542622-772281b13aa8?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 375,
    nights: 3,
    hotel: {
      name: "YOTEL Amsterdam",
      stars: 4,
      rating: 4.2,
      area: "Amsterdam Noord",
      board: "room-only",
      amenities: ["bike-rental", "design", "restaurant", "quiet-area"],
      styleTags: ["clean-budget", "boutique", "city"]
    },
    flight: {
      airline: "easyJet",
      departureAirport: "LGW",
      arrivalAirport: "AMS",
      outboundTime: "06:45",
      returnTime: "19:00",
      stops: 0,
      durationHours: 1.2,
      baggageIncluded: false
    },
    transfer: { type: "train plus ferry", minutes: 35, included: false },
    vibeTags: ["cultural", "foodie", "budget", "adventurous"],
    settingTags: ["city"],
    atmosphereTags: ["quiet", "social", "relaxed"],
    pros: ["Good value for Amsterdam", "Creative neighbourhood", "Direct flight"],
    cons: ["Early outbound flight", "Not in the canal ring"]
  }),
  createPackage({
    id: "paris-latin-romance",
    destination: "Paris",
    title: "Latin Quarter Romantic Escape",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 690,
    nights: 4,
    hotel: {
      name: "Hotel Les Dames du Pantheon",
      stars: 4,
      rating: 4.5,
      area: "Latin Quarter",
      board: "breakfast",
      amenities: ["breakfast", "central", "boutique-design", "walkable"],
      styleTags: ["boutique", "central", "romantic"]
    },
    flight: {
      airline: "Air France",
      departureAirport: "AMS",
      arrivalAirport: "CDG",
      outboundTime: "11:10",
      returnTime: "16:35",
      stops: 0,
      durationHours: 1.25,
      baggageIncluded: true
    },
    transfer: { type: "train", minutes: 45, included: false },
    vibeTags: ["romantic", "cultural", "foodie", "luxurious"],
    settingTags: ["city", "historic-center"],
    atmosphereTags: ["romantic", "premium", "lively"],
    pros: ["Romantic boutique feel", "Direct flights", "Breakfast and baggage included"],
    cons: ["Airport transfer takes time", "Rooms can be Paris-sized"]
  }),
  createPackage({
    id: "paris-family-fun",
    destination: "Paris",
    title: "Paris Family Parks and City",
    imageUrl: "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1200&q=80",
    pricePerPerson: 760,
    nights: 4,
    hotel: {
      name: "Aparthotel Adagio Marne-la-Vallee",
      stars: 3,
      rating: 4.1,
      area: "Val d'Europe",
      board: "room-only",
      amenities: ["kitchenette", "family-rooms", "pool", "shopping-nearby"],
      styleTags: ["family-friendly", "clean-budget", "resort"]
    },
    flight: {
      airline: "KLM",
      departureAirport: "AMS",
      arrivalAirport: "CDG",
      outboundTime: "08:55",
      returnTime: "18:50",
      stops: 0,
      durationHours: 1.25,
      baggageIncluded: true
    },
    transfer: { type: "train", minutes: 55, included: false },
    vibeTags: ["family", "cultural", "adventurous", "budget"],
    settingTags: ["city", "resort"],
    atmosphereTags: ["family-friendly", "lively", "social"],
    pros: ["Family rooms and kitchenette", "Easy for theme parks", "Direct flights"],
    cons: ["Not central Paris", "Room only board"]
  })
];

export const mockPackageAdapter: PackageSearchAdapter = {
  search() {
    return mockPackages;
  }
};
