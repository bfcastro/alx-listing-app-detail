import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.id === id);

  if (!property) return <p className="p-6">Property not found</p>;

  return (
    <div className="container mx-auto flex flex-col lg:flex-row gap-8 p-6">
      {/* Left: Property Details */}
      <div className="flex-1">
        <PropertyDetail property={property} />
        <ReviewSection reviews={property.reviews} />
      </div>

      {/* Right: Booking */}
      <BookingSection price={property.price} />
    </div>
  );
}