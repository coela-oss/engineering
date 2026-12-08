# Nuxt and Vue

Resolve the version from the package and lockfile before recommending framework APIs. Keep server-only configuration out of client projections. Treat typecheck, SSR/build, packaged consumer and browser flow as distinct checks; reproduce the affected route and failure state. Use versioned contracts between shared modules and applications rather than sibling source paths.

## Scope, evidence and decisions

- General behavior: use [Nuxt 4 upgrade guidance](https://nuxt.com/docs/4.x/getting-started/upgrade) for Nuxt 4, and [Vue 3 tooling guidance](https://vuejs.org/guide/scaling-up/tooling.html) for Vue 3 SFC checks. A bundler build alone is not a typecheck (checked 2026-12-08). Do not execute an upgrade command merely because documentation shows it.
- Local observation (2026-12-08): current declarations include Nuxt 4.6.2 and Vue 3.5.44, matching existing upstream releases ([Nuxt](https://github.com/nuxt/nuxt/releases/tag/v4.6.2), [Vue](https://github.com/vuejs/core/releases/tag/v3.5.44)). Exact importer resolutions, compatibility flags, generated types and SSR/browser behavior remain unverified.
- Coela recommendation: require owner package and lock evidence before selecting Nuxt APIs; record runtime config projection, SSR mode and compatibility flags. Keep server secrets out of client projections. Check type generation/typecheck, SSR build, packed module consumer and affected browser success/failure flow independently when applicable.
- Exception/stop: a Vue-only module is not evidence of Nuxt. Missing framework evidence leaves Nuxt selection unresolved; use applicable Vue guidance without claiming Nuxt compatibility. A client secret exposure blocks acceptance. Document an intentional compatibility-mode change and test its changed defaults before adopting it.
- Fictional check: an SSR build succeeds but the route fails after hydration; acceptance remains blocked until the browser flow passes.
