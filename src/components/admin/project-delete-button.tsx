"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function ProjectDeleteButton({ id }: { id: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="text-red-400 hover:underline"
      onClick={async () => {
        if (!confirm("Delete this project?")) return;
        const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
        if (!res.ok) {
          toast.error("Delete failed");
          return;
        }
        toast.success("Deleted");
        router.refresh();
      }}
    >
      Delete
    </button>
  );
}
