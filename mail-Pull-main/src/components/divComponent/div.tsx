// Div.tsx

import type { divAttributes } from "../../utilties/typedec";

interface DivProps extends divAttributes {}

export function Div({
  children,
  id,
  onClick,
  style,
  onMouseEnter,
  onMouseLeave,
  ...rest
}: DivProps) {
  return (
    <div
      id={id}
      onClick={onClick}
      style={style}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      {...rest}
    >
      {children}
    </div>
  );
}
