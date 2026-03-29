import { Priority } from "@/backend";
import { Badge } from "@/components/ui/badge";

export function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === Priority.high)
    return (
      <Badge className="bg-red-100 text-red-700 hover:bg-red-100 border-red-200">
        🔴 High
      </Badge>
    );
  if (priority === Priority.medium)
    return (
      <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-yellow-200">
        🟡 Medium
      </Badge>
    );
  return (
    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
      🟢 Low
    </Badge>
  );
}
