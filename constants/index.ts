import { PropertyProps } from "@/interfaces";
export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    id: "splash-villa",
    name: "Splash Villa",
    rating: 4.8,
    address: { city: "Accra", country: "Ghana" },
    image: "/images/villa-main.jpg",
    images: [
      "/images/villa-1.jpg",
      "/images/villa-2.jpg",
      "/images/villa-3.jpg",
      "/images/villa-4.jpg",
    ],
    description:
      "A luxury beachfront villa with modern amenities and breathtaking views.",
    category: ["WiFi", "Pool", "Parking", "Air Conditioning", "Breakfast"],
    price: 120,
    reviews: [
      {
        name: "John Doe",
        avatar: "/images/user1.jpg",
        rating: 5,
        comment: "Amazing stay, will definitely come back!",
      },
      {
        name: "Jane Smith",
        avatar: "/images/user2.jpg",
        rating: 4,
        comment: "Lovely property, very comfortable.",
      },
    ],
  },
];