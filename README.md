# The Fantasy Atlas

A browser-based deduction game built with Kiro IDE for Kiroween 2026. Enter a haunted archive, investigate six unlabeled fantasy maps, record clues in a field journal, and restore each realm by naming it.

[Play The Fantasy Atlas](https://the-fantasy-atlas.vercel.app/)

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Run the project's verification checks with `npm test`, `npm run lint`, and `npm run build`.

## Kiro workflow

The [core spec](.kiro/specs/fantasy-atlas-core) contains requirements, design, and implementation tasks. [Steering files](.kiro/steering) document product goals, technology choices, and repository structure. The [verification script](.kiro/hooks/pre-commit.sh) runs the tests, linter, and production build when invoked.

## License and artwork

Original project software and documentation are released under the [MIT License](LICENSE). Third-party dependencies and assets retain their respective terms. See the [artwork inventory](ARTWORK.md) for the scope of the code license and the map files used in the project.
