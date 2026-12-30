/** Web label adapted from Stackra UI. See the package README and LICENSE. */
import type { LabelContractProps } from "../contracts/index.ts";
import type { LabelRootProps } from "@heroui/react/label";
import { omitUndefined } from "./omit-undefined.ts";
import { Label as HeroLabel } from "@heroui/react/label";
import type { ReactElement } from "react";

/** Props of the web Label: the shared contract plus HeroUI v3's own label props, passed through unchanged. */
export type LabelProps = LabelContractProps &
  Omit<LabelRootProps, keyof LabelContractProps>;

/** Associate a visible label with a control using htmlFor. */
export function Label({
  isRequired,
  isInvalid,
  isDisabled,
  ...rest
}: LabelProps): ReactElement {
  return (
    <HeroLabel
      {...rest}
      {...omitUndefined({ isRequired, isInvalid, isDisabled })}
    />
  );
}
