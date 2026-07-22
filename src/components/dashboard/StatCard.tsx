import type { LucideIcon } from "lucide-react";
import Card from "../ui/Card";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  color?: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "text-blue-600",
}: StatCardProps) {
  return (
    <Card className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-500">{title}</p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          {value}
        </h2>
      </div>

      <div
        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 ${color}`}
      >
        <Icon size={28} />
      </div>
    </Card>
  );
}