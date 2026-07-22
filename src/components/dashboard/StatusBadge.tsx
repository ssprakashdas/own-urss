import clsx from "clsx";

interface StatusBadgeProps {
  status: "Active" | "Completed" | "Cancelled";
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        "rounded-full px-3 py-1 text-xs font-semibold",
        {
          "bg-green-100 text-green-700": status === "Active",
          "bg-blue-100 text-blue-700": status === "Completed",
          "bg-red-100 text-red-700": status === "Cancelled",
        }
      )}
    >
      {status}
    </span>
  );
}