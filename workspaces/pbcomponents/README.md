# pbcomponents

[![npm version](https://img.shields.io/npm/v/@prosazhin/pbcomponents.svg)](https://www.npmjs.com/package/@prosazhin/pbcomponents)
[![npm downloads](https://img.shields.io/npm/dm/@prosazhin/pbcomponents.svg)](https://www.npmjs.com/package/@prosazhin/pbcomponents)
[![node](https://img.shields.io/node/v/@prosazhin/pbcomponents.svg)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/@prosazhin/pbcomponents.svg)](https://github.com/prosazhin/pbcomponents/blob/main/LICENSE)

**English** · [Русский](https://github.com/prosazhin/pbcomponents/blob/main/README.ru.md)

UI component library for React with TypeScript and Tailwind CSS v4: buttons, form fields, popovers, dialogs,
notifications and more. Built on [pbstyles](https://github.com/prosazhin/pbstyles) tokens, with light and dark themes out
of the box.

🌐 [Website](https://prosazhin.dev/design-system?lang=en) ·
📖 [Documentation](https://prosazhin.dev/docs/pbcomponents?lang=en) ·
🎨 [Figma community](https://www.figma.com/community/file/1214486013859546496/pbcomponents) ·
🖼 [Behance](https://www.behance.net/gallery/206064847/pbcomponents) ·
📦 [npm](https://www.npmjs.com/package/@prosazhin/pbcomponents) ·
📝 [Releases](https://github.com/prosazhin/pbcomponents/releases)

## Contents

- [Features](#features)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Components](#components)
- [Hooks](#hooks)
- [Providers](#providers)
- [Dark theme](#dark-theme)
- [Links in Next.js](#links-in-nextjs)
- [Development](#development)
- [Related projects](#related-projects)
- [Contributing](#contributing)
- [Author](#author)
- [License](#license)

## Features

- **Typed.** Written in TypeScript, props and types are exported from the package.
- **Tailwind v4 inside.** Styles are prefixed with `pbc:`, so they do not clash with your own Tailwind classes.
- **Light and dark themes.** Follows `prefers-color-scheme` or is switched manually with `data-theme`.
- **Accessible.** Native elements, keyboard support and aria attributes.
- **Controlled and uncontrolled.** Form components work in both modes.
- **Figma file.** The same components are available in a [Figma community file](https://www.figma.com/community/file/1214486013859546496/pbcomponents).

## Installation

```bash
npm install @prosazhin/pbcomponents
# or
yarn add @prosazhin/pbcomponents
```

Requires React 19.

## Quick start

Styles are bundled and imported together with the package. Wrap the app in `PBCProvider` to enable notifications and
dialogs, then use the components:

```javascript
import { Button, PBCProvider } from '@prosazhin/pbcomponents';

const App = () => (
  <PBCProvider>
    <Button size='m' color='primary' theme='filled' onClick={() => {}}>
      Button
    </Button>
  </PBCProvider>
);
```

## Components

Each component page on the website has a live preview and the full API.

### Basic

| Component     | Docs                                                                 |
| :------------ | :------------------------------------------------------------------- |
| `Button`      | [Open](https://prosazhin.dev/docs/pbcomponents/button?lang=en)       |
| `ButtonGroup` | [Open](https://prosazhin.dev/docs/pbcomponents/button-group?lang=en) |
| `Badge`       | [Open](https://prosazhin.dev/docs/pbcomponents/badge?lang=en)        |
| `Tag`         | [Open](https://prosazhin.dev/docs/pbcomponents/tag?lang=en)          |
| `Alert`       | [Open](https://prosazhin.dev/docs/pbcomponents/alert?lang=en)        |
| `Progress`    | [Open](https://prosazhin.dev/docs/pbcomponents/progress?lang=en)     |
| `Pagination`  | [Open](https://prosazhin.dev/docs/pbcomponents/pagination?lang=en)   |
| `Headline`    | [Open](https://prosazhin.dev/docs/pbcomponents/headline?lang=en)     |
| `Container`   | [Open](https://prosazhin.dev/docs/pbcomponents/container?lang=en)    |

### Forms

| Component          | Docs                                                                       |
| :----------------- | :------------------------------------------------------------------------- |
| `Input`            | [Open](https://prosazhin.dev/docs/pbcomponents/input?lang=en)              |
| `Textarea`         | [Open](https://prosazhin.dev/docs/pbcomponents/textarea?lang=en)           |
| `Select`           | [Open](https://prosazhin.dev/docs/pbcomponents/select?lang=en)             |
| `Search`           | [Open](https://prosazhin.dev/docs/pbcomponents/search?lang=en)             |
| `Field`            | [Open](https://prosazhin.dev/docs/pbcomponents/field?lang=en)              |
| `Checkbox`         | [Open](https://prosazhin.dev/docs/pbcomponents/checkbox?lang=en)           |
| `CheckboxGroup`    | [Open](https://prosazhin.dev/docs/pbcomponents/checkbox-group?lang=en)     |
| `Toggle`           | [Open](https://prosazhin.dev/docs/pbcomponents/toggle?lang=en)             |
| `Radio`            | [Open](https://prosazhin.dev/docs/pbcomponents/radio?lang=en)              |
| `RadioGroup`       | [Open](https://prosazhin.dev/docs/pbcomponents/radio-group?lang=en)        |
| `InlineRadio`      | [Open](https://prosazhin.dev/docs/pbcomponents/inline-radio?lang=en)       |
| `InlineRadioGroup` | [Open](https://prosazhin.dev/docs/pbcomponents/inline-radio-group?lang=en) |

### Navigation & disclosure

| Component       | Docs                                                                   |
| :-------------- | :--------------------------------------------------------------------- |
| `Tabs`          | [Open](https://prosazhin.dev/docs/pbcomponents/tabs?lang=en)           |
| `Tab`           | [Open](https://prosazhin.dev/docs/pbcomponents/tab?lang=en)            |
| `Collapse`      | [Open](https://prosazhin.dev/docs/pbcomponents/collapse?lang=en)       |
| `CollapseGroup` | [Open](https://prosazhin.dev/docs/pbcomponents/collapse-group?lang=en) |

### Overlays

| Component        | Docs                                                                    |
| :--------------- | :---------------------------------------------------------------------- |
| `Popover`        | [Open](https://prosazhin.dev/docs/pbcomponents/popover?lang=en)         |
| `PopoverItem`    | [Open](https://prosazhin.dev/docs/pbcomponents/popover-item?lang=en)    |
| `ConfirmPopover` | [Open](https://prosazhin.dev/docs/pbcomponents/confirm-popover?lang=en) |
| `Tooltip`        | [Open](https://prosazhin.dev/docs/pbcomponents/tooltip?lang=en)         |
| `Dialog`         | [Open](https://prosazhin.dev/docs/pbcomponents/dialog?lang=en)          |
| `ConfirmDialog`  | [Open](https://prosazhin.dev/docs/pbcomponents/confirm-dialog?lang=en)  |
| `Notification`   | [Open](https://prosazhin.dev/docs/pbcomponents/notification?lang=en)    |

### Providers

| Component               | Docs                                                                           |
| :---------------------- | :----------------------------------------------------------------------------- |
| `PBCProvider`           | [Open](https://prosazhin.dev/docs/pbcomponents/pbc-provider?lang=en)           |
| `DialogProvider`        | [Open](https://prosazhin.dev/docs/pbcomponents/dialog-provider?lang=en)        |
| `NotificationsProvider` | [Open](https://prosazhin.dev/docs/pbcomponents/notifications-provider?lang=en) |

### Helpers

| Component | Docs                                                            |
| :-------- | :-------------------------------------------------------------- |
| `Text`    | [Open](https://prosazhin.dev/docs/pbcomponents/text?lang=en)    |
| `Icon`    | [Open](https://prosazhin.dev/docs/pbcomponents/icon?lang=en)    |
| `Content` | [Open](https://prosazhin.dev/docs/pbcomponents/content?lang=en) |

## Hooks

| Hook                   | Docs                                                                           |
| :--------------------- | :----------------------------------------------------------------------------- |
| `useClickOutside`      | [Open](https://prosazhin.dev/docs/pbcomponents/use-click-outside?lang=en)      |
| `useControllableState` | [Open](https://prosazhin.dev/docs/pbcomponents/use-controllable-state?lang=en) |
| `useCountdown`         | [Open](https://prosazhin.dev/docs/pbcomponents/use-countdown?lang=en)          |
| `useHoverControllable` | [Open](https://prosazhin.dev/docs/pbcomponents/use-hover-controllable?lang=en) |
| `useKeydown`           | [Open](https://prosazhin.dev/docs/pbcomponents/use-keydown?lang=en)            |
| `useMergeRefs`         | [Open](https://prosazhin.dev/docs/pbcomponents/use-merge-refs?lang=en)         |
| `usePopover`           | [Open](https://prosazhin.dev/docs/pbcomponents/use-popover?lang=en)            |
| `useScreenSize`        | [Open](https://prosazhin.dev/docs/pbcomponents/use-screen-size?lang=en)        |
| `useDialog`            | [Open](https://prosazhin.dev/docs/pbcomponents/use-dialog?lang=en)             |
| `useShowDialog`        | [Open](https://prosazhin.dev/docs/pbcomponents/use-show-dialog?lang=en)        |
| `useNotifications`     | [Open](https://prosazhin.dev/docs/pbcomponents/use-notifications?lang=en)      |

## Providers

`PBCProvider` is a wrapper for the notifications and dialog providers, so they do not have to be set up separately.

```javascript
import { PBCProvider } from '@prosazhin/pbcomponents';

const App = () => (
  <PBCProvider
    notifications={{
      top: 48,
      onError: (error, context) => console.error('Notification callback error', error, context),
    }}
  >
    {children}
  </PBCProvider>
);
```

### Notifications

```javascript
import { Button, useNotifications } from '@prosazhin/pbcomponents';

const Component = () => {
  const { showNotification } = useNotifications();

  return <Button onClick={() => showNotification({ headline: 'Headline', children: 'Description' })}>Show</Button>;
};
```

### Dialogs

```javascript
import { Button, Dialog, useDialog, useShowDialog } from '@prosazhin/pbcomponents';

const DIALOG_ID = 'my-dialog';

const Component = () => {
  const { closeDialog } = useDialog();
  const showDialog = useShowDialog(() => (
    <Dialog id={DIALOG_ID}>
      <div>Dialog content</div>
      <Button color='primary' theme='filled' onClick={() => closeDialog(DIALOG_ID)}>
        Close
      </Button>
    </Dialog>
  ));

  return <Button onClick={showDialog}>Open dialog</Button>;
};
```

## Dark theme

Colors come from [pbstyles](https://github.com/prosazhin/pbstyles) tokens. Without any setup the theme follows the system
`prefers-color-scheme`. To control it manually, set `data-theme` on `<html>` or on any container:

```html
<html data-theme="dark">
  <div data-theme="light">This block is always light</div>
</html>
```

## Links in Next.js

Components that render as a link when `href` is set (`Button`, `Tab`, `Popover.Item`, `Tag`) accept a `linkComponent`
prop to use a custom link, e.g. `next/link`:

```javascript
import NextLink from 'next/link';

<Button href='/about' linkComponent={NextLink}>
  About
</Button>;
```

## Development

The repository is an npm workspaces monorepo: the library in
[`workspaces/pbcomponents`](https://github.com/prosazhin/pbcomponents/tree/main/workspaces/pbcomponents) and a local
Storybook playground in `workspaces/storybook`.

```bash
npm install
npm run dev     # library watch build + Storybook
npm run build   # build the library
npm run lint
npm test
```

## Related projects

- [pbstyles](https://github.com/prosazhin/pbstyles) — design tokens and styles the components are built on.
- [mixin-dictionary](https://github.com/prosazhin/mixin-dictionary) — tokens to CSS variables and LESS/SCSS mixins.
- [tailwind-dictionary](https://github.com/prosazhin/tailwind-dictionary) — tokens to a Tailwind CSS theme.

## Contributing

Bug reports and ideas are welcome in [issues](https://github.com/prosazhin/pbcomponents/issues).

For pull requests and local checks, see [CONTRIBUTING.md](https://github.com/prosazhin/pbcomponents/blob/main/CONTRIBUTING.md).

## Author

**Evgenii Sazhin**, frontend developer & designer — [prosazhin.dev](https://prosazhin.dev?lang=en) ·
[GitHub](https://github.com/prosazhin) · [Telegram](https://t.me/prosazhin) ·
[LinkedIn](https://www.linkedin.com/in/prosazhin)

If the library is useful to you, give it a ⭐ on [GitHub](https://github.com/prosazhin/pbcomponents).

## License

[MIT](https://github.com/prosazhin/pbcomponents/blob/main/LICENSE) © Evgenii Sazhin
