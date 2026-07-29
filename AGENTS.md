# Beauty Kitchen project instructions

Before starting work in this repository:

1. Read `docs/PROJECT_CONTEXT.md`.
2. Check the current branch and working-tree status.
3. Preserve untracked files in `Исходные материалы/` and unrelated user changes.

## Task routing

- Website code, design, media, catalog data and releases belong to **«01 Сайт и контент»**.
- SOnline, Yandex Maps booking, Telegram and notifications belong to **«02 Интеграции»**.
- Yandex Business audit, reviews, photos and promotion belong to **«03 Яндекс Бизнес»**.
- Accounts, GitVerse permissions and customer handover belong to **«04 Доступы и передача»**.
- Cross-cutting decisions and priorities belong to **«00 Обзор проекта»**.

Only the website task should modify production code by default. Other tasks must not change files, production, or external systems unless the user explicitly requests it.

After a material change, update `docs/PROJECT_CONTEXT.md` when its status or next steps have changed.
