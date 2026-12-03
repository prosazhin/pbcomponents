# pbcomponents

[![npm version](https://img.shields.io/npm/v/@prosazhin/pbcomponents.svg)](https://www.npmjs.com/package/@prosazhin/pbcomponents)
[![npm downloads](https://img.shields.io/npm/dm/@prosazhin/pbcomponents.svg)](https://www.npmjs.com/package/@prosazhin/pbcomponents)
[![node](https://img.shields.io/node/v/@prosazhin/pbcomponents.svg)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/@prosazhin/pbcomponents.svg)](https://github.com/prosazhin/pbcomponents/blob/main/LICENSE)

[English](https://github.com/prosazhin/pbcomponents/blob/main/README.md) · **Русский**

UI-библиотека компонентов для React на TypeScript и Tailwind CSS v4: кнопки, поля форм, попапы, диалоги, уведомления и
не только. Построена на токенах [pbstyles](https://github.com/prosazhin/pbstyles), светлая и тёмная темы работают из
коробки.

🌐 [Сайт](https://prosazhin.dev/design-system?lang=ru) ·
📖 [Документация](https://prosazhin.dev/docs/pbcomponents?lang=ru) ·
🎨 [Figma community](https://www.figma.com/community/file/1214486013859546496/pbcomponents) ·
🖼 [Behance](https://www.behance.net/gallery/206064847/pbcomponents) ·
📦 [npm](https://www.npmjs.com/package/@prosazhin/pbcomponents) ·
📝 [Релизы](https://github.com/prosazhin/pbcomponents/releases)

## Содержание

- [Возможности](#возможности)
- [Установка](#установка)
- [Быстрый старт](#быстрый-старт)
- [Компоненты](#компоненты)
- [Хуки](#хуки)
- [Провайдеры](#провайдеры)
- [Тёмная тема](#тёмная-тема)
- [Ссылки в Next.js](#ссылки-в-nextjs)
- [Разработка](#разработка)
- [Связанные проекты](#связанные-проекты)
- [Участие в разработке](#участие-в-разработке)
- [Автор](#автор)
- [Лицензия](#лицензия)

## Возможности

- **Типизация.** Написана на TypeScript, пропсы и типы экспортируются из пакета.
- **Tailwind v4 внутри.** Стили с префиксом `pbc:`, поэтому не конфликтуют с вашими классами Tailwind.
- **Светлая и тёмная темы.** Следуют `prefers-color-scheme` или переключаются вручную через `data-theme`.
- **Доступность.** Нативные элементы, управление с клавиатуры и aria-атрибуты.
- **Controlled и uncontrolled.** Компоненты форм работают в обоих режимах.
- **Файл в Figma.** Те же компоненты есть в [Figma community](https://www.figma.com/community/file/1214486013859546496/pbcomponents).

## Установка

```bash
npm install @prosazhin/pbcomponents
# или
yarn add @prosazhin/pbcomponents
```

Нужен React 19.

## Быстрый старт

Стили идут в комплекте и подключаются вместе с пакетом. Оберните приложение в `PBCProvider`, чтобы заработали
уведомления и диалоги, и используйте компоненты:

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

## Компоненты

На странице каждого компонента на сайте есть живое превью и полное описание API.

### Базовые

| Компонент     | Документация                                                            |
| :------------ | :---------------------------------------------------------------------- |
| `Button`      | [Открыть](https://prosazhin.dev/docs/pbcomponents/button?lang=ru)       |
| `ButtonGroup` | [Открыть](https://prosazhin.dev/docs/pbcomponents/button-group?lang=ru) |
| `Badge`       | [Открыть](https://prosazhin.dev/docs/pbcomponents/badge?lang=ru)        |
| `Tag`         | [Открыть](https://prosazhin.dev/docs/pbcomponents/tag?lang=ru)          |
| `Alert`       | [Открыть](https://prosazhin.dev/docs/pbcomponents/alert?lang=ru)        |
| `Progress`    | [Открыть](https://prosazhin.dev/docs/pbcomponents/progress?lang=ru)     |
| `Pagination`  | [Открыть](https://prosazhin.dev/docs/pbcomponents/pagination?lang=ru)   |
| `Headline`    | [Открыть](https://prosazhin.dev/docs/pbcomponents/headline?lang=ru)     |
| `Container`   | [Открыть](https://prosazhin.dev/docs/pbcomponents/container?lang=ru)    |

### Формы

| Компонент          | Документация                                                                  |
| :----------------- | :---------------------------------------------------------------------------- |
| `Input`            | [Открыть](https://prosazhin.dev/docs/pbcomponents/input?lang=ru)              |
| `Textarea`         | [Открыть](https://prosazhin.dev/docs/pbcomponents/textarea?lang=ru)           |
| `Select`           | [Открыть](https://prosazhin.dev/docs/pbcomponents/select?lang=ru)             |
| `Search`           | [Открыть](https://prosazhin.dev/docs/pbcomponents/search?lang=ru)             |
| `Field`            | [Открыть](https://prosazhin.dev/docs/pbcomponents/field?lang=ru)              |
| `Checkbox`         | [Открыть](https://prosazhin.dev/docs/pbcomponents/checkbox?lang=ru)           |
| `CheckboxGroup`    | [Открыть](https://prosazhin.dev/docs/pbcomponents/checkbox-group?lang=ru)     |
| `Toggle`           | [Открыть](https://prosazhin.dev/docs/pbcomponents/toggle?lang=ru)             |
| `Radio`            | [Открыть](https://prosazhin.dev/docs/pbcomponents/radio?lang=ru)              |
| `RadioGroup`       | [Открыть](https://prosazhin.dev/docs/pbcomponents/radio-group?lang=ru)        |
| `InlineRadio`      | [Открыть](https://prosazhin.dev/docs/pbcomponents/inline-radio?lang=ru)       |
| `InlineRadioGroup` | [Открыть](https://prosazhin.dev/docs/pbcomponents/inline-radio-group?lang=ru) |

### Навигация и раскрытие

| Компонент       | Документация                                                              |
| :-------------- | :------------------------------------------------------------------------ |
| `Tabs`          | [Открыть](https://prosazhin.dev/docs/pbcomponents/tabs?lang=ru)           |
| `Tab`           | [Открыть](https://prosazhin.dev/docs/pbcomponents/tab?lang=ru)            |
| `Collapse`      | [Открыть](https://prosazhin.dev/docs/pbcomponents/collapse?lang=ru)       |
| `CollapseGroup` | [Открыть](https://prosazhin.dev/docs/pbcomponents/collapse-group?lang=ru) |

### Оверлеи

| Компонент        | Документация                                                               |
| :--------------- | :------------------------------------------------------------------------- |
| `Popover`        | [Открыть](https://prosazhin.dev/docs/pbcomponents/popover?lang=ru)         |
| `PopoverItem`    | [Открыть](https://prosazhin.dev/docs/pbcomponents/popover-item?lang=ru)    |
| `ConfirmPopover` | [Открыть](https://prosazhin.dev/docs/pbcomponents/confirm-popover?lang=ru) |
| `Tooltip`        | [Открыть](https://prosazhin.dev/docs/pbcomponents/tooltip?lang=ru)         |
| `Dialog`         | [Открыть](https://prosazhin.dev/docs/pbcomponents/dialog?lang=ru)          |
| `ConfirmDialog`  | [Открыть](https://prosazhin.dev/docs/pbcomponents/confirm-dialog?lang=ru)  |
| `Notification`   | [Открыть](https://prosazhin.dev/docs/pbcomponents/notification?lang=ru)    |

### Провайдеры

| Компонент               | Документация                                                                      |
| :---------------------- | :-------------------------------------------------------------------------------- |
| `PBCProvider`           | [Открыть](https://prosazhin.dev/docs/pbcomponents/pbc-provider?lang=ru)           |
| `DialogProvider`        | [Открыть](https://prosazhin.dev/docs/pbcomponents/dialog-provider?lang=ru)        |
| `NotificationsProvider` | [Открыть](https://prosazhin.dev/docs/pbcomponents/notifications-provider?lang=ru) |

### Хелперы

| Компонент | Документация                                                       |
| :-------- | :----------------------------------------------------------------- |
| `Text`    | [Открыть](https://prosazhin.dev/docs/pbcomponents/text?lang=ru)    |
| `Icon`    | [Открыть](https://prosazhin.dev/docs/pbcomponents/icon?lang=ru)    |
| `Content` | [Открыть](https://prosazhin.dev/docs/pbcomponents/content?lang=ru) |

## Хуки

| Хук                    | Документация                                                                      |
| :--------------------- | :-------------------------------------------------------------------------------- |
| `useClickOutside`      | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-click-outside?lang=ru)      |
| `useControllableState` | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-controllable-state?lang=ru) |
| `useCountdown`         | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-countdown?lang=ru)          |
| `useHoverControllable` | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-hover-controllable?lang=ru) |
| `useKeydown`           | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-keydown?lang=ru)            |
| `useMergeRefs`         | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-merge-refs?lang=ru)         |
| `usePopover`           | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-popover?lang=ru)            |
| `useScreenSize`        | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-screen-size?lang=ru)        |
| `useDialog`            | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-dialog?lang=ru)             |
| `useShowDialog`        | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-show-dialog?lang=ru)        |
| `useNotifications`     | [Открыть](https://prosazhin.dev/docs/pbcomponents/use-notifications?lang=ru)      |

## Провайдеры

`PBCProvider` — обёртка над провайдерами уведомлений и диалогов, чтобы не подключать их по отдельности.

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

### Уведомления

```javascript
import { Button, useNotifications } from '@prosazhin/pbcomponents';

const Component = () => {
  const { showNotification } = useNotifications();

  return <Button onClick={() => showNotification({ headline: 'Headline', children: 'Description' })}>Show</Button>;
};
```

### Диалоги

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

## Тёмная тема

Цвета приходят из токенов [pbstyles](https://github.com/prosazhin/pbstyles). Без настройки тема следует системному
`prefers-color-scheme`. Чтобы управлять ею вручную, задайте `data-theme` на `<html>` или на любом контейнере:

```html
<html data-theme="dark">
  <div data-theme="light">Этот блок всегда светлый</div>
</html>
```

## Ссылки в Next.js

Компоненты, которые при заданном `href` рендерятся ссылкой (`Button`, `Tab`, `Popover.Item`, `Tag`), принимают проп
`linkComponent` для своей ссылки, например `next/link`:

```javascript
import NextLink from 'next/link';

<Button href='/about' linkComponent={NextLink}>
  About
</Button>;
```

## Разработка

Репозиторий — монорепо на npm workspaces: библиотека в
[`workspaces/pbcomponents`](https://github.com/prosazhin/pbcomponents/tree/main/workspaces/pbcomponents) и локальный
playground на Storybook в `workspaces/storybook`.

```bash
npm install
npm run dev     # watch-сборка библиотеки + Storybook
npm run build   # сборка библиотеки
npm run lint
npm test
```

## Связанные проекты

- [pbstyles](https://github.com/prosazhin/pbstyles) — дизайн-токены и стили, на которых построены компоненты.
- [mixin-dictionary](https://github.com/prosazhin/mixin-dictionary) — токены в CSS-переменные и миксины LESS/SCSS.
- [tailwind-dictionary](https://github.com/prosazhin/tailwind-dictionary) — токены в тему Tailwind CSS.

## Участие в разработке

Сообщения об ошибках и идеи приветствуются в [issues](https://github.com/prosazhin/pbcomponents/issues).

Порядок работы с pull requests и команды для проверок описаны в [CONTRIBUTING.md](https://github.com/prosazhin/pbcomponents/blob/main/CONTRIBUTING.md).

## Автор

**Евгений Сажин**, фронтенд-разработчик и дизайнер — [prosazhin.dev](https://prosazhin.dev?lang=ru) ·
[GitHub](https://github.com/prosazhin) · [Telegram](https://t.me/prosazhin) ·
[LinkedIn](https://www.linkedin.com/in/prosazhin)

Если библиотека вам полезна, поставьте ⭐ на [GitHub](https://github.com/prosazhin/pbcomponents).

## Лицензия

[MIT](https://github.com/prosazhin/pbcomponents/blob/main/LICENSE) © Evgenii Sazhin
