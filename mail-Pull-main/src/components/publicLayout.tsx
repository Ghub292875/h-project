import { useContext } from "react";
import { GlobalUseContext } from "../context/context";
import type { layoutAttributes } from "../utilties/typedec";
import { ToastComponent } from "./Toast/toast";

export function PublicLayout({ children }: layoutAttributes) {
  const { state } = useContext(GlobalUseContext);

  return (
    <div className="w-full h-screen flex flex-col">
{state?.isToastState?.notificationState && state?.isToastState?.notificationText && (
  <ToastComponent />
)}
      {children}
    </div>
  );
}
