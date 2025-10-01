import { useState } from "react";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const getTotal = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const nights = (end.getTime() - start.getTime()) / (1000 * 3600 * 24);
    return nights > 0 ? nights * price : 0;
  };

  return (
    <div className="bg-white p-6 shadow-md rounded-lg lg:w-1/3">
      <h3 className="text-xl font-semibold">${price}/night</h3>

      {/* Date Pickers */}
      <div className="mt-4">
        <label className="block">Check-in</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="border p-2 w-full mt-1 rounded"
        />
      </div>
      <div className="mt-4">
        <label className="block">Check-out</label>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="border p-2 w-full mt-1 rounded"
        />
      </div>

      {/* Total */}
      <div className="mt-4">
        <p>
          Total payment:{" "}
          <strong>${getTotal().toFixed(2)}</strong>
        </p>
      </div>

      <button className="mt-6 w-full bg-green-500 text-white py-2 px-4 rounded-md hover:bg-green-600">
        Reserve now
      </button>
    </div>
  );
};

export default BookingSection;