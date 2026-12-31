# Tasks: Themes for authentik from CSS libraries

**Input**: Design documents from `/specs/001-css-themes/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md),
[contracts/](contracts/)

**Format**: `[ID] [P?] [Story] Description`. [P] tasks touch different files and can be done at the same time.

## Phase 1: Setup

- [x] T001 Package, types, lint and format in `package.json`, `tsconfig.json`, `.oxlintrc.json`, `.oxfmtrc.json`
- [x] T002 [P] Test authentik in `tests/authentik/compose.yml`, with flows, sources, users and a brand per theme in
      `tests/authentik/blueprints/pages.yaml`
- [x] T003 [P] The 20 pages in `tests/pages.ts`

## Phase 2: Foundation

- [x] T004 Rewriting of selectors in `scripts/graft.mjs`, with `tests/unit/graft.test.ts`
- [x] T005 authentik's elements in `scripts/elements.mjs`
- [x] T006 Shared layers in `src/tokens.css`, `src/base.css`, `src/finish.css`
- [x] T007 Build with its checks in `scripts/build.mjs`

**Checkpoint**: a theme can be built and put into the test authentik.

## Phase 3: User Story 1 - The look of a library (P1)

- [x] T008 [US1] Comparison with the library in `tests/e2e/fidelity.spec.ts`
- [x] T009 [US1] Bootstrap in `themes/bootstrap/`
- [x] T010 [P] [US1] Tabler in `themes/tabler/`
- [x] T011 [P] [US1] Basecoat in `themes/basecoat/`
- [x] T012 [P] [US1] daisyUI in `themes/daisyui/`
- [x] T013 [P] [US1] Bulma in `themes/bulma/`
- [x] T014 [P] [US1] Primer CSS in `themes/primer/`
- [x] T015 [P] [US1] Oat UI in `themes/oat/`
- [x] T016 [P] [US1] Beer CSS in `themes/beercss/`

**Checkpoint**: SC-001.

## Phase 4: User Story 2 - Readable for everybody (P1)

- [x] T017 [US2] axe and phone width on every page in `tests/e2e/pages.spec.ts`
- [x] T018 [US2] Colours that were too faint, in `themes/*/theme.css`, with reasons in `docs/limits.md`

**Checkpoint**: SC-002 and SC-003.

## Phase 5: User Story 3 - Adapting a theme (P2)

- [x] T019 [US3] Guide in `docs/configuration.md`
- [x] T020 [US3] Its examples as a test in `tests/e2e/configuration.spec.ts`

**Checkpoint**: SC-005.

## Phase 6: User Story 4 - Adding a library (P3)

- [x] T021 [US4] Guide in `docs/development.md`, contract in `contracts/theme-definition.md`

## Phase 7: Finish

- [x] T022 [P] `README.md` with pictures, the other guides in `docs/`, `CHANGELOG.md`
- [x] T023 [P] Licences in `THIRD_PARTY_NOTICES.md`
- [x] T024 Workflows in `.github/workflows/`
- [ ] T025 First release

## Dependencies

- Phase 2 needs Phase 1, and all stories need Phase 2.
- T009 came first, because it shaped the shared layers; T010 to T016 are independent of each other.
- Story 2 checks the themes of Story 1. Stories 3 and 4 need one finished theme.
