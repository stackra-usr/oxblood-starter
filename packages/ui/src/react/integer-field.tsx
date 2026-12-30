import { useId } from "react";
import { Input } from "@heroui/react/input";
import type { IntegerFieldProps } from "../contracts/index.ts";
import { Label } from "./label.tsx";

/**
 * Preserve the raw text while editing so an empty field stays distinct from zero.
 * HTML limits aid input. The calling domain still validates every value.
 */
export function IntegerField({ label, onChange, ...props }: IntegerFieldProps) {
  const id = useId();
  return (
    <div className="ui-field">
      <Label htmlFor={id}>{label}</Label>
      <Input
        {...props}
        id={id}
        type="number"
        step="1"
        required
        onChange={(event) => onChange(event.currentTarget.value)}
      />
    </div>
  );
}
