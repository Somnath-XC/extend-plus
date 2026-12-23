import { useCallback } from "react";
import { useToast as useV2Toast } from "@/shell/ui";

/**
 * The page was written against the main app's shadcn toast API: toast({ title, description, variant }).
 * Here that call is shown with the v2 toast from shell/ui (ToastProvider is mounted in Shell).
 */
type ToastInput = { title?: string; description?: string; variant?: "default" | "destructive" };

export function useToast() {
  const show = useV2Toast();
  const toast = useCallback(
    ({ title, description, variant }: ToastInput) =>
      show(description ?? "", variant === "destructive" ? "error" : "check_circle", title),
    [show],
  );
  return { toast };
}
