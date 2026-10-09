# AGENTS.md

## Язык ответов

- Всегда отвечать **только на русском языке**.
- Не переключаться на английский, если это отдельно не потребовал пользователь в явном виде.

## Назначение репозитория

`pbcomponents` — монорепозиторий UI-библиотеки компонентов `pbcomponents` и локального playground на Storybook.

Документация библиотеки живёт на сайте: https://prosazhin.dev/docs/pbcomponents. Storybook никуда не публикуется и используется только локально для просмотра компонентов при разработке.

## Workspace-структура проекта

### Корень репозитория

- `package.json` — root workspace-конфиг (`workspaces/*`), общие скрипты (`dev`, `build`, `lint`, `format`).
- `package-lock.json` — lockfile npm.
- `README.md` / `README.ru.md` — документация проекта (EN/RU). `workspaces/pbcomponents/README.md` — копия английской версии для npm, при правке синхронизировать (`cp README.md workspaces/pbcomponents/README.md`).
- `LICENSE` — лицензия.
- `.github/` — CI/workflows.
- `.vscode/` — локальные настройки IDE.

### Пакеты

- `workspaces/pbcomponents` — исходники библиотеки компонентов React.

### Playground

- `workspaces/storybook` — локальный Storybook playground для просмотра компонентов при разработке (не собирается и не публикуется).

---

## Подробно: `workspaces/pbcomponents`

### Основные директории

- `workspaces/pbcomponents/src/assets/`
  - `index.css` (подключение Tailwind с префиксом `pbc` и темы `@prosazhin/pbstyles`)
  - `x-mark-16.svg`
  - `x-mark-20.svg`
- `workspaces/pbcomponents/src/components/`
  - `index.ts` (экспорты компонентов)
  - `helpers/`
  - `shared/`
- `workspaces/pbcomponents/src/hooks/`
- `workspaces/pbcomponents/src/index.ts` (публичная точка входа)
- `workspaces/pbcomponents/src/types.ts` (общие типы пропсов: размеры, цвета, `LinkComponentType` и т.д.)
- `workspaces/pbcomponents/src/vite-env.d.ts`
- `workspaces/pbcomponents/tests/` (тесты, см. раздел «Автотесты»)

### Components: helpers

Каждый компонент — отдельная папка с `index.tsx`.

- `workspaces/pbcomponents/src/components/helpers/content/` (шкала `.content` из фигмы: `size` 10–32, иконка и gap подбираются по размеру)
- `workspaces/pbcomponents/src/components/helpers/icon/` (`size` — размер иконки в px)
- `workspaces/pbcomponents/src/components/helpers/text/` (`size` — размер шрифта 10–32)
- `workspaces/pbcomponents/src/components/helpers/control-label/` (внутренний: раскладка Checkbox/Toggle/Radio — контрол, подпись, описание)
- `workspaces/pbcomponents/src/components/helpers/group-frame/` (внутренний: подпись, описание и ошибка у CheckboxGroup/RadioGroup)
- `workspaces/pbcomponents/src/components/helpers/popover-panel/` (внутренний: оболочка попапа — рамка, тень, поиск)
- `workspaces/pbcomponents/src/components/helpers/select-list/` (внутренний: попап со списком пунктов Select/Search)
- `workspaces/pbcomponents/src/components/helpers/select-option/` (внутренний: пункт списка Select/Search)

Внутренние хелперы (`control-label`, `group-frame`, `popover-panel`, `select-list`, `select-option`) из пакета не экспортируются.

### Components: shared

Каждый компонент — отдельная папка с `index.tsx`; группы и провайдеры — тоже отдельные папки, а не вложенные файлы.

- `workspaces/pbcomponents/src/components/shared/alert/`
- `workspaces/pbcomponents/src/components/shared/badge/`
- `workspaces/pbcomponents/src/components/shared/button/`
- `workspaces/pbcomponents/src/components/shared/button-group/`
- `workspaces/pbcomponents/src/components/shared/checkbox/`
- `workspaces/pbcomponents/src/components/shared/checkbox-group/`
- `workspaces/pbcomponents/src/components/shared/collapse/`
- `workspaces/pbcomponents/src/components/shared/collapse-group/`
- `workspaces/pbcomponents/src/components/shared/confirm-dialog/`
- `workspaces/pbcomponents/src/components/shared/confirm-popover/`
- `workspaces/pbcomponents/src/components/shared/container/`
- `workspaces/pbcomponents/src/components/shared/dialog/`
- `workspaces/pbcomponents/src/components/shared/dialog-provider/` (`index.ts`, `provider.tsx`, `store.ts`, `types.ts`)
- `workspaces/pbcomponents/src/components/shared/field/`
- `workspaces/pbcomponents/src/components/shared/headline/`
- `workspaces/pbcomponents/src/components/shared/inline-radio/`
- `workspaces/pbcomponents/src/components/shared/inline-radio-group/`
- `workspaces/pbcomponents/src/components/shared/input/`
- `workspaces/pbcomponents/src/components/shared/notification/`
- `workspaces/pbcomponents/src/components/shared/notifications-provider/` (`index.ts`, `provider.tsx`, `store.ts`, `types.ts`)
- `workspaces/pbcomponents/src/components/shared/pagination/`
- `workspaces/pbcomponents/src/components/shared/pbc-provider/` (агрегирующий провайдер)
- `workspaces/pbcomponents/src/components/shared/popover/` (`index.tsx`, `context.ts` — контекст, через который `Popover.Item` закрывает попап; меню собирается из `Popover` + `Popover.Item`, отдельного Dropdown нет)
- `workspaces/pbcomponents/src/components/shared/popover-item/` (пункт меню, доступен и как `Popover.Item`)
- `workspaces/pbcomponents/src/components/shared/progress/`
- `workspaces/pbcomponents/src/components/shared/radio/`
- `workspaces/pbcomponents/src/components/shared/radio-group/`
- `workspaces/pbcomponents/src/components/shared/search/`
- `workspaces/pbcomponents/src/components/shared/select/`
- `workspaces/pbcomponents/src/components/shared/tab/`
- `workspaces/pbcomponents/src/components/shared/tabs/`
- `workspaces/pbcomponents/src/components/shared/tag/`
- `workspaces/pbcomponents/src/components/shared/textarea/`
- `workspaces/pbcomponents/src/components/shared/toggle/`
- `workspaces/pbcomponents/src/components/shared/tooltip/`

### Hooks

- `workspaces/pbcomponents/src/hooks/use-click-outside.ts`
- `workspaces/pbcomponents/src/hooks/use-controllable-state.ts`
- `workspaces/pbcomponents/src/hooks/use-countdown.ts`
- `workspaces/pbcomponents/src/hooks/use-hover-controllable.ts`
- `workspaces/pbcomponents/src/hooks/use-keydown.ts`
- `workspaces/pbcomponents/src/hooks/use-merge-refs.ts`
- `workspaces/pbcomponents/src/hooks/use-popover.ts` (позиционирование и поведение попапов на `@floating-ui/react`: Popover, Select, Search, ConfirmPopover, Tooltip; анимация попапов — на motion, как во всей библиотеке)
- `workspaces/pbcomponents/src/hooks/use-screen-size.ts`
- `workspaces/pbcomponents/src/hooks/use-select-state.ts` (внутренний, не экспортируется: выбор, фильтр и попап у Select и Search)

### Цвета и темы

- Цветовые токены приходят из `@prosazhin/pbstyles` (`styles/tailwind/theme.css`), в компонентах используются только семантические имена: `basic-*`, `primary-*`, `secondary-*`, `success-*`, `danger-*` (шкала `50`–`400`), `text-primary` / `text-secondary` / `text-contrast`, `outline-*`. Палитру (`gray-*`, `blue-*` и т.д.) и хардкод цветов в компонентах не использовать.
- Цвет `warning` есть только у Badge и Alert (`ColorWithWarningType`), у Button его нет.
- Взаимоисключающие утилиты одного свойства (цвет текста, фон) не ставить одновременно «базой + условием»: в tailwind v4 порядок в css не совпадает с порядком в `className`, и базовый класс может перебить условный. Писать через тернарник.
- Рамки делать через `inset-ring` (`pbc:inset-ring pbc:inset-ring-<токен>`), а не через `border`: как обводка inside в фигме, рамка не добавляет к размеру, и отступы совпадают с макетом. Рамка без одной стороны — через отдельный класс в `index.css` (пример: `.pbc-inset-ring-no-top` у сомкнутого CollapseGroup). Для плавной смены цвета рамки нужен `pbc:transition`, а не `pbc:transition-colors`.
- Тёмная тема работает через токены: автоматически по `prefers-color-scheme` или принудительно через `data-theme="light" | "dark"` на `<html>` или любом контейнере. В компонентах отдельных dark-классов нет и быть не должно.

---

## Подробно: `workspaces/storybook` (Storybook)

### Storybook-конфиг

- `workspaces/storybook/.storybook/main.ts`
- `workspaces/storybook/.storybook/preview.tsx` (глобальный `PBCProvider`, переключатель темы Light/Dark в тулбаре — ставит `data-theme` на `<html>`)
- `workspaces/storybook/.storybook/manager.js` (синхронизирует оформление Storybook с переключателем темы)
- `workspaces/storybook/.storybook/theme.js` (светлая и тёмная темы оформления Storybook)
- `workspaces/storybook/.storybook/manager-head.html`

### Stories

#### Components stories

Одна история на файл: при нескольких `export const` Storybook разворачивает страницу компонента в папку.

- `workspaces/storybook/stories/components/Alert.stories.tsx`
- `workspaces/storybook/stories/components/Badge.stories.tsx`
- `workspaces/storybook/stories/components/Container.stories.tsx`
- `workspaces/storybook/stories/components/Headline.stories.tsx`
- `workspaces/storybook/stories/components/Pagination.stories.tsx`
- `workspaces/storybook/stories/components/Progress.stories.tsx`
- `workspaces/storybook/stories/components/Tag.stories.tsx`
- `workspaces/storybook/stories/components/Tooltip.stories.tsx`
- `workspaces/storybook/stories/components/button/Button.stories.tsx`
- `workspaces/storybook/stories/components/button/Group.stories.tsx`
- `workspaces/storybook/stories/components/checkbox/Checkbox.stories.tsx`
- `workspaces/storybook/stories/components/checkbox/Group.stories.tsx`
- `workspaces/storybook/stories/components/checkbox/Toggle.stories.tsx`
- `workspaces/storybook/stories/components/collapse/Collapse.stories.tsx`
- `workspaces/storybook/stories/components/collapse/Group.stories.tsx`
- `workspaces/storybook/stories/components/dialog/ConfirmDialog.stories.tsx`
- `workspaces/storybook/stories/components/dialog/Dialog.stories.tsx`
- `workspaces/storybook/stories/components/dialog/DialogProvider.stories.tsx`
- `workspaces/storybook/stories/components/field/Field.stories.tsx`
- `workspaces/storybook/stories/components/field/Input.stories.tsx`
- `workspaces/storybook/stories/components/field/Search.stories.tsx`
- `workspaces/storybook/stories/components/field/Select.stories.tsx`
- `workspaces/storybook/stories/components/field/Textarea.stories.tsx`
- `workspaces/storybook/stories/components/inline-radio/Group.stories.tsx`
- `workspaces/storybook/stories/components/inline-radio/InlineRadio.stories.tsx`
- `workspaces/storybook/stories/components/notification/Notification.stories.tsx`
- `workspaces/storybook/stories/components/notification/NotificationsProvider.stories.tsx`
- `workspaces/storybook/stories/components/pbc-provider/PBCProvider.stories.tsx`
- `workspaces/storybook/stories/components/popover/ConfirmPopover.stories.tsx`
- `workspaces/storybook/stories/components/popover/Popover.stories.tsx`
- `workspaces/storybook/stories/components/popover/PopoverItem.stories.tsx`
- `workspaces/storybook/stories/components/radio/Group.stories.tsx`
- `workspaces/storybook/stories/components/radio/Radio.stories.tsx`
- `workspaces/storybook/stories/components/tabs/Tab.stories.tsx`
- `workspaces/storybook/stories/components/tabs/Tabs.stories.tsx`

#### Helpers stories

- `workspaces/storybook/stories/helpers/Content.stories.tsx`
- `workspaces/storybook/stories/helpers/Icon.stories.tsx`
- `workspaces/storybook/stories/helpers/Text.stories.tsx`

---

## Быстрые команды

### В корне

- `npm run dev` — параллельно библиотека + Storybook.
- `npm run dev:components` — watch-сборка библиотеки.
- `npm run dev:storybook` — запуск Storybook.
- `npm run build` — сборка библиотеки.
- `npm run lint` — линт по всем workspace.
- `npm test` — тесты библиотеки.

### Библиотека

- `npm run --workspace=pbcomponents dev`
- `npm run --workspace=pbcomponents build`
- `npm run --workspace=pbcomponents lint`
- `npm run --workspace=pbcomponents test` (`test:watch` — в режиме наблюдения)

### Storybook playground

- `npm run --workspace=pbcomponents-storybook dev`
- `npm run --workspace=pbcomponents-storybook lint`

---

## Автотесты

- Тесты есть только у библиотеки: `workspaces/pbcomponents/tests/` (Vitest + jsdom + Testing Library), конфиг — `workspaces/pbcomponents/vitest.config.ts`.
  - `tests/setup.ts` — jest-dom матчеры и полифилы jsdom (`<dialog>` show/showModal/close, `matchMedia`).
  - `tests/exports.test.ts` — публичный api пакета: список экспортов из `src/index.ts`. При добавлении или удалении экспорта обновлять список здесь.
  - `tests/hooks/`, `tests/stores/` — чистая логика: хуки, редьюсеры провайдеров.
  - `tests/components/` — поведение компонентов через Testing Library (клики, клавиатура, controlled/uncontrolled, aria).
- Тесты лежат вне `src`, чтобы не попадать в сборку и `d.ts`. Типы тестов проверяются в `lint` (`tsc -p tests/tsconfig.json`).
- Проверяем поведение и api, а не tailwind-классы и вёрстку.
- Полного покрытия не добиваемся. При правке логики компонента — добавлять или обновлять тест на эту логику.
- `npm test` гоняется в CI и перед публикацией.
- Для `workspaces/storybook` тесты не пишем.

---

## Правила для агентных правок

- Не ломать публичные экспорты из `workspaces/pbcomponents/src/index.ts`.
- Для новых компонентов добавлять:
  1. папку компонента с `index.tsx` в `src/components/shared/<kebab-name>/` (группа — отдельная папка `<name>-group/`),
  2. экспорт в `src/components/index.ts`,
  3. реэкспорт в `src/index.ts`,
  4. историю в `workspaces/storybook/stories/...`.
- Для провайдеров и сценариев с порталом использовать отдельные demo-истории.
- Поддерживать единый стиль stories: типизация через `Meta`/`StoryObj`, рабочие `args`, валидные `argTypes`.
