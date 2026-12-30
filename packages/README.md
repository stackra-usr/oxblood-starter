# Workspace packages

| Package | Public responsibility |
| --- | --- |
| [Commerce](commerce/) | Rules, validation and quote queries |
| [Core](core/) | Authoring verbs, results and value types |
| [UI](ui/) | Web controls, shared props and theme tokens |
| [CLI](cli/) | Node-only development, verification and build commands |

Use public exports between packages. Commerce depends on core and stays
independent of the UI. Put tests beside their owner in src/**/__tests__.
Declare local dependencies with `workspace:*` in the consuming manifest.
Run `pnpm install` and commit the updated pnpm-lock.yaml.
