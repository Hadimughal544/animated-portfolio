"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function PostDeleteButton({ id }: { id: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      className="text-red-400 hover:underline"
      onClick={async () => {
        if (!confirm("Delete post?")) return;
        const res = await fetch(`/api/admin/posts/${id}`, { method: "DELETE" });
        if (!res.ok) {
          toast.error("Failed");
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
