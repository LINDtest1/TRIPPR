export interface Scooter {
  id: string;
  name: string;
  image: string;
  capacity: string;
  price: string;
  duration: string;
  location: string[];
  type: string;
  features: string[];
}

export interface Route {
  id: string;
  name: string;
  image: string;
  description: string;
  duration: string;
  location: string;
  difficulty: "Easy" | "Medium" | "Challenging";
  stops: string[];
  bestTime: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  address: string;
  hours: string;
  instructions: string;
}

export const LOCATIONS: Location[] = [
  {
    id: "san-juan",
    name: "San Juan / Santurce",
    description: "Perfect for city rides, food stops, beaches, nightlife, and cultural landmarks.",
    address: "123 Calle Loíza, San Juan, PR 00911",
    hours: "8:00 AM - 10:00 PM",
    instructions: "Located in the heart of Santurce, near the beach. Look for the orange TRIP flags."
  },
  {
    id: "aguadilla",
    name: "Aguadilla",
    description: "Perfect for scenic coastal rides, beaches, surf spots, sunsets, and west-side adventures.",
    address: "456 Route 110, Aguadilla, PR 00603",
    hours: "9:00 AM - 8:00 PM",
    instructions: "Just minutes from the airport and Crash Boat Beach. Look for our container shop."
  }
];

export const SCOOTERS: Scooter[] = [
  {
    id: "solo-explorer",
    name: "Solo Explorer",
    image: "https://images.unsplash.com/photo-1620216654316-24bb23f79024?q=80&w=600&auto=format&fit=crop",
    capacity: "1 Rider",
    price: "$45",
    duration: "Full Day",
    location: ["san-juan", "aguadilla"],
    type: "Classic",
    features: ["Under-seat storage", "USB Charger", "Easy handled"]
  },
  {
    id: "island-duo",
    name: "Island Duo",
    image: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?q=80&w=600&auto=format&fit=crop",
    capacity: "2 Riders",
    price: "$65",
    duration: "Full Day",
    location: ["san-juan", "aguadilla"],
    type: "Premium",
    features: ["Double seat", "Storage box", "Enhanced stability"]
  },
  {
    id: "retro-vibe",
    name: "Retro Vibe",
    image: "https://images.unsplash.com/photo-1527245017843-09753106579c?q=80&w=600&auto=format&fit=crop",
    capacity: "1-2 Riders",
    price: "$75",
    duration: "Full Day",
    location: ["san-juan"],
    type: "Vintage",
    features: ["Vintage aesthetics", "Leather seats", "Great for photos"]
  }
];

export const ROUTES: Route[] = [
  {
    id: "city-trip",
    name: "City TRIP",
    image: "https://images.unsplash.com/photo-1612690669207-fed642192c40?q=80&w=800&auto=format&fit=crop",
    description: "Navigate through the historic streets of Old San Juan and colorful Santurce.",
    duration: "3-4 Hours",
    location: "San Juan",
    difficulty: "Easy",
    stops: ["El Morro", "La Perla", "Calle Loíza", "Pintura Santurce"],
    bestTime: "Morning or Late Afternoon"
  },
  {
    id: "beach-trip",
    name: "Beach TRIP",
    image: "https://images.unsplash.com/photo-1619441113174-88461502422c?q=80&w=800&auto=format&fit=crop",
    description: "Sun, sand, and ocean breeze along the coast from Condado to Isla Verde.",
    duration: "4-5 Hours",
    location: "San Juan",
    difficulty: "Easy",
    stops: ["Condado Beach", "Ocean Park", "Isla Verde", "Piñones"],
    bestTime: "11:00 AM - 4:00 PM"
  },
  {
    id: "sunset-trip",
    name: "Sunset TRIP",
    image: "https://images.unsplash.com/photo-1605335750800-474070da827a?q=80&w=800&auto=format&fit=crop",
    description: "The most beautiful sunsets on the island from the cliffs of Aguadilla.",
    duration: "2-3 Hours",
    location: "Aguadilla",
    difficulty: "Medium",
    stops: ["Crash Boat", "Survival Beach", "Punta Borinquen Lighthouse"],
    bestTime: "Starting at 5:00 PM"
  },
  {
    id: "foodie-trip",
    name: "Foodie TRIP",
    image: "https://images.unsplash.com/photo-1595111166308-4122bc13d528?q=80&w=800&auto=format&fit=crop",
    description: "A culinary journey through the best local chinchorros and hidden gems.",
    duration: "5-6 Hours",
    location: "San Juan / Aguadilla",
    difficulty: "Easy",
    stops: ["La Placita", "Guateke", "Mofongo Shops", "Coffee Stops"],
    bestTime: "Lunch or Dinner time"
  }
];
