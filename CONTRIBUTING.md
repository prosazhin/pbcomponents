# Contributing to pbcomponents

## Report a bug or suggest a feature

Check the [open issues](https://github.com/prosazhin/pbcomponents/issues) for the same topic, then use the [issue forms](https://github.com/prosazhin/pbcomponents/issues/new/choose). Issues and pull requests are welcome in English or Russian.

Use the [private reporting form](https://github.com/prosazhin/pbcomponents/security/advisories/new) for security vulnerabilities.

## Open a pull request

Fork the repository and create a branch from `main`. Run the following checks from the repository root.

```bash
npm ci
npm run build
npm run lint
npm test
```

Run `npm run dev` to check component changes in Storybook. Add or update a behavior test when the change affects how a component works.

Open your pull request against `main`. Describe the change, how you verified it, and any related issue.
