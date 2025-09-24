import { cn } from "@/lib/utils";
import type { ProjectUpdate } from "@/lib/data";
import { CheckCircle, Circle, Clock } from "lucide-react";

const getStatusIcon = (status: ProjectUpdate["status"]) => {
  switch (status) {
    case "Completed":
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    case "In Progress":
      return <Clock className="h-5 w-5 text-blue-500" />;
    default:
      return <Circle className="h-5 w-5 text-muted-foreground" />;
  }
};

export function ProjectTimeline({ updates }: { updates: ProjectUpdate[] }) {
  return (
    <div className="space-y-8">
      {updates.map((update, index) => (
        <div key={update.id} className="flex gap-x-3">
          <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-2.5 after:w-px after:-translate-x-[0.5px] after:bg-border">
            <div className="relative z-10 flex h-5 w-5 items-center justify-center">
              {getStatusIcon(update.status)}
            </div>
          </div>

          <div className="grow pt-1 pb-8">
            <div className="flex justify-between items-center">
                <p className="font-medium text-foreground">{update.update}</p>
                <p className="text-xs text-muted-foreground">{new Date(update.timestamp).toLocaleDateString()}</p>
            </div>
            <p className="text-sm text-muted-foreground">Status changed to: {update.status}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
