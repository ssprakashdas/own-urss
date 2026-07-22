import StatusBadge from "./StatusBadge";

const bookings = [
  {
    id: "#1024",
    driver: "Rahul Kumar",
    date: "Today",
    status: "Active",
  },
  {
    id: "#1023",
    driver: "Amit Singh",
    date: "Yesterday",
    status: "Completed",
  },
  {
    id: "#1022",
    driver: "Rakesh Das",
    date: "20 Jul",
    status: "Cancelled",
  },
] as const;

export default function BookingTable() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold">
          Recent Bookings
        </h2>

        <button className="text-sm font-semibold text-blue-600 hover:underline">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b">
            <tr className="text-left text-slate-500">
              <th className="pb-3">Booking ID</th>
              <th className="pb-3">Driver</th>
              <th className="pb-3">Date</th>
              <th className="pb-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="border-b last:border-none"
              >
                <td className="py-4 font-medium">
                  {booking.id}
                </td>

                <td>{booking.driver}</td>

                <td>{booking.date}</td>

                <td>
                  <StatusBadge status={booking.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}