# Changelog

## 11.0.0

- **Breaking Change** The package major now follows the NestJS major: 11.0.0 is the NestJS 11 line that 6.x was. Move `^6.0.5` to `^11.0.0`
- **Breaking Change** Requires Node 20.19.0 or later
- **Breaking Change** `@google-cloud/pubsub` is a dependency (`^5.3.1`) instead of a `^3` peer. The service's own `@google-cloud/pubsub` no longer has to match
- **Breaking Change** The `reflect-metadata` peer dependency is dropped
- **Breaking Change** TypeScript consumers with `skipLibCheck: false` need `@types/node` 20 or later, for the gaxios declarations under `@google-cloud/pubsub` 5
- **Breaking Change** `dist` no longer ships compiled specs or `gc-pubsub.timeout.controller`, a spec helper that was never exported from the package root. Remove any `@tawk.to/nestjs-google-pubsub-microservice/dist/...` import
- Fixed: a reply that can't be published (e.g. the requester's reply topic was already deleted) is logged instead of exiting the server process
- Fixed: an error while the server handles a message is logged instead of exiting the process. With `noAck` (the default), the message is nacked
- Fixed: a message the parser can't read is logged and acked instead of exiting the process
- Fixed: a request whose publish fails after `close()` no longer exits the process
- `uuid` is declared as a dependency
- `GCPubSubContext` takes the pattern type as a type parameter, and `getMessage()` is typed as `Message`
- `dist` is compiled to ES2022 (was ES2017)
- Dev: npm only (yarn removed); `.nvmrc` 20.20.2; lockfile regenerated; `cross-spawn` 7.1.2 in the lockfile
- Dev: TypeScript 6 with strict null checks; `tsconfig.json` (IDE and typecheck) and `tsconfig.build.json` (build)
- Dev: ESLint 10 flat config on the `@tawk.to/nx-generators` rules; Prettier 3
- Dev: Jest 30, ts-jest 29.4, sinon 22, supertest 7, `@types/node` 20
- Dev: husky 9 with lint-staged 16 and commitlint 21; `typecheck`, `lint`, `lint:fix` and `sanity` scripts; `prepublishOnly` runs `sanity`
- Dev: scoped `glob` / `minimatch` overrides under Jest and typescript-eslint
- Dev: the publish workflow runs on manual dispatch only; CircleCI and release-it removed
