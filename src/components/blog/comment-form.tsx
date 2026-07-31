"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { z } from "zod";
import { commentSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";

type CommentValues = z.infer<typeof commentSchema>;

export function CommentForm({ postId }: { postId: string }) {
  const form = useForm<CommentValues>({
    resolver: zodResolver(commentSchema),
    defaultValues: { postId, name: "", email: "", body: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const res = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      toast.error("Could not post your comment. Please try again.");
      return;
    }
    toast.success("Thank you — your comment is awaiting moderation.");
    form.reset({ postId, name: "", email: "", body: "" });
  });

  const { errors, isSubmitting } = form.formState;

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="hidden" {...form.register("postId")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="comment-name">Name</Label>
          <Input id="comment-name" placeholder="Your name" {...form.register("name")} />
          {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <Label htmlFor="comment-email">Email</Label>
          <Input
            id="comment-email"
            type="email"
            placeholder="you@example.com"
            {...form.register("email")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="comment-body">Comment</Label>
        <Textarea
          id="comment-body"
          placeholder="Share your thoughts…"
          {...form.register("body")}
        />
        {errors.body && <p className="mt-1.5 text-xs text-red-500">{errors.body.message}</p>}
      </div>

      <Button type="submit" variant="gold" disabled={isSubmitting}>
        {isSubmitting ? "Posting…" : "Post Comment"}
      </Button>
    </form>
  );
}
