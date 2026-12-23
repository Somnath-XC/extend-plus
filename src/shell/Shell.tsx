import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { FooterV2 } from "./FooterV2";
import { HeaderV2 } from "./HeaderV2";
import { ToastProvider } from "./ui";
import "../styles/home.css";

/** Wrapper for the page: .xc-v2 scope, the v2 header and footer, and toasts. */
export function V2Shell({ children }: { children: ReactNode }) {
  return (
    <div className="xc-v2">
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <HeaderV2 />
          {children}
          <FooterV2 />
        </ToastProvider>
      </MotionConfig>
    </div>
  );
}
