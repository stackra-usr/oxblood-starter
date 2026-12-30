# Oxblood UI

A local workspace package for the starter. Import [web controls](src/react/index.ts)
through `@oxblood/ui/react` and [shared props](src/contracts/index.ts) through
`@oxblood/ui/contracts`. The quote feature uses a controlled integer input,
an accessible label and a reset button. Empty input stays distinct from zero.

## Styles

Import `@oxblood/ui/theme.css` once after Tailwind in the app stylesheet.
[The theme](src/theme.css) loads the required HeroUI component styles and
defines Oxblood colors. Add component styles here when introducing new controls.
Keep form layout and feature-specific rules in the application.

## Source and scope

The label contract, web label and undefined-prop helper are adapted from
[Stackra UI at ad1a2b8](https://github.com/stackra-inc/stackra/tree/ad1a2b8a2d5d5d6ec70a58007fbae3e806910594/packages/design-system/ui/src).
The [MIT notice](LICENSE) applies to those portions. The source paths are
`contracts/types/label-contract-props.type.ts`, `react/label/`,
`core/functions/omit-undefined.function.ts` and `core/types/defined-props.type.ts`.

The button uses HeroUI directly through this package. IntegerField composes
the adapted label with HeroUI Input. The remaining upstream catalog and
native adapters are outside this initial web package. No private registry is required.
