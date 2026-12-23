# Changelog

## Unreleased

## 0.14.1 (2026-12-23)

- Upgrade the `@kejistan/enum` dependency to v1.

## 0.14.0 (2026-12-23)

- Require Node.js 22.17 or later. Node.js 20 is no longer supported.
- Upgrade the `@mrleebo/prisma-ast` dependency to 0.16, which resolves `npm audit` findings in `lodash`.
- Replace the `glob` dependency with Node's built-in glob, which resolves `npm audit` findings in `glob` and `minimatch`.
- Support schemas with partial indexes, for example `@@index([tenantId], where: { deletedAt: null })`.
- Upgrade the `zod` dependency to v4. Config parse errors now use the zod 4 messages, for example `Invalid input: expected string, received number`.

## 0.13.1 (2026-01-14)

- [#799](https://github.com/loop-payments/prisma-lint/pull/799) Fix field parsing in `require-field-index` rule for `@@unique` attributes with named constraints.

## 0.13.0 (2025-12-29)

- [#790](https://github.com/loop-payments/prisma-lint/issues/790) Add support for Prisma 7 config file schema path configuration (`prisma.config.ts` or `.config/prisma.ts`). The `package.json#prisma.schema` field remains supported for backwards compatibility.

## 0.12.0 (2025-12-04)

- [#355](https://github.com/loop-payments/prisma-lint/issues/355) Add new `/// prisma-lint-ignore-field` comment to ignore specific fields.

## 0.11.0 (2025-11-07)

- Add new rule `enum-value-case`.
- Deprecate `enum-value-snake-case` rule in favor of new `enum-value-case` rule.

## 0.10.3

- Add support for index functions (e.g. `@@index(createdAt(sort: Desc))`) in `require-field-index` rule.

## 0.10.2 (2025-05-24)

- [#683](https://github.com/loop-payments/prisma-lint/issues/683) Stop requiring defaults for `@ignored` relation fields.

## 0.10.1 (2025-04-30)

- [#622](https://github.com/loop-payments/prisma-lint/issues/662) Require case-sensitive compound word match for snake case conversion. Fixes bug introduced in `0.10.0`.

## 0.10.0 (2025-03-25)

- Add support for `case: 'upper'` option in `enum-value-snake-case` rule.
- Improve handling of `compoundWords` for snake case rules.

## 0.9.0 (2025-03-19)

- [#611](https://github.com/loop-payments/prisma-lint/issues/611) Add `nativeType` option to `require-field-type` rule to additionally enforce native DB types if needed.
- Update dependencies, including `commander` to `13.1.0`.

## 0.8.0 (2025-01-17)

- Add new rule `field-name-grammatical-number`.

## 0.7.0 (2024-10-17)

- Add support for parsing Prisma schema directory names and globs specified in `package.json`.

## 0.6.0 (2024-08-16)

- Add new rules `enum-name-pascal-case` and `enum-value-snake-case`.
- Add new rule `ban-unbounded-string-type`.
- Add new rules `model-name-pascal-case` and `field-name-camel-case`.

Thanks to @andyjy for these new rules!

## 0.5.0 (2024-05-01)

- [#388](https://github.com/loop-payments/prisma-lint/issues/388) Teach `field-name-mapping-snake-case` ignore comments about individual fields.

## 0.4.0 (2024-04-23)

- [#363](https://github.com/loop-payments/prisma-lint/issues/363) Require enum and custom type fields to use snake case in `field-name-mapping-snake-case`.

## 0.3.0 (2024-04-03)

- [#330](https://github.com/loop-payments/prisma-lint/issues/330) Remove `requirePrefix` option and add `requireUnderscorePrefixForIds` to `field-name-mapping-snake-case` to actually support MongoDB naming conventions.

## 0.2.0 (2024-03-29)

- [#354](https://github.com/loop-payments/prisma-lint/issues/354) Add `allowlist` to `model-name-grammatical-number`.

## 0.1.3 (2024-03-23)

- Upgrade `@mrleebo/prisma-ast` to get new version that supports mapped enums.

## 0.1.2 (2024-03-13)

- Add `require-prefix` option to `field-name-mapping-snake-case` to support MongoDB naming conventions.

## 0.1.1 (2024-03-09)

- Upgrade dependencies.

## 0.1.0 (2024-01-06)

- [#275](https://github.com/loop-payments/prisma-lint/issues/275) Add new rule `require-default-empty-arrays`.

## 0.0.26 (2023-12-30)

- Show violation for incorrect mapping of single-word field name.

## 0.0.25 (2023-11-25)

- Avoid empty line in `simple` output format.

## 0.0.24 (2023-11-24)

- Add new `-o, --output` option which accepts `simple` (the default), `none`, `contextual`, `filepath`, and `json`.

## 0.0.23 (2023-11-15)

- Allow ignoring required fields with default values in `forbid-required-ignored-field`.

## 0.0.22 (2023-11-10)

- Add option to pluralize snake case model names.

## 0.0.20 (2023-08-22)

- Add support for reading prisma schema configuration from `package.json`.

## 0.0.19 (2023-08-04)

- Add rule to forbid required ignored fields, which have [surprising side effects](https://github.com/prisma/prisma/issues/13467).

## 0.0.18 (2023-06-06)

- [#59](https://github.com/loop-payments/prisma-lint/issues/59) Add support for `@map` and `@@map` without keys.
- [#56](https://github.com/loop-payments/prisma-lint/issues/56) Clearer error message when configuration not found.

## 0.0.17 (2023-06-01)

- Show clearer error if "rules" is missing from config.
- Allow ignore parameters for the `forbid-field` rule.

## 0.0.16 (2023-05-31)

- Minor tweaks to rules documentation.

## 0.0.15 (2023-05-30)

- Add Loop example configuration.
- Add comment to README about rules being disabled by default.
- Improve error output for invalid and missing configuration files.

## 0.0.12 (2023-05-30)

- Fix behavior when no CLI arg is provided.

## 0.0.11 (2023-05-30)

- Add support for terminal colors and `--no-color` CLI option.

## 0.0.10 (2023-05-30)

- Support automatic releases on version changes.

## 0.0.4 (2023-05-30)

- Add CHANGELOG.

## 0.0.3 (2023-05-29)

- Add full implementation of first version.

## 0.0.2 (2023-05-23)

- Fix release contents.

## 0.0.1 (2023-05-23)

- Add initial skeleton code.
