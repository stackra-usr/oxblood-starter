import type { ReactNode } from "react";

/** Props shared by the web and native `Label`. */
export interface LabelContractProps {
  /** The label's text, required: a label with none names nothing. It names the field for assistive technology. */
  readonly children: ReactNode;
  /** True to mark the field as required: the label shows an asterisk. */
  readonly isRequired?: boolean | undefined;
  /** True to draw the label in the error colour. */
  readonly isInvalid?: boolean | undefined;
  /** True to draw the label in the disabled style. */
  readonly isDisabled?: boolean | undefined;
}

/** A visible label and native numeric limits for a controlled integer input. */
export interface IntegerFieldProps {
  name: string;
  label: string;
  value: string;
  min: number;
  max: number;
  onChange(value: string): void;
}
