import { Status } from "@/backend";
import { Badge } from "@/components/ui/badge";

export function StatusBadge({ status }: { status: Status }) {
  if (status === Status.resolved)
    return (
      <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-green-200">
        ✓ Resolved
      </Badge>
    );
  if (status === Status.inProgress)
    return (
      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 border-blue-200">
        ⟳ In Progress
      </Badge>
    );
  return (
    <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-amber-200">
      ◷ Pending
    </Badge>
  );
}
