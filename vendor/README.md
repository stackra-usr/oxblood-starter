# Framework packages

The starter installs four prebuilt 0.1.0 archives until registry publication. The CLI runs project commands, core provides authoring primitives, clients handles live queries and UI supplies controls and theme styles. These archives contain executable JavaScript and type declarations. Public copies are readable by anyone.

For upgrades, build a new version in the framework repository, review its contents and licenses, update the relevant file references and regenerate the root pnpm lockfile. Run the clean install, checks and browser suite before merging. Never edit an archive in place.
