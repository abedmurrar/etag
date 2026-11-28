# etag

[![CI][ci-image]][ci-url]

Create simple HTTP ETags

## This fork

This is [abedmurrar/etag](https://github.com/abedmurrar/etag), a fork of
[jshttp/etag](https://github.com/jshttp/etag) used by
[abedmurrar/express](https://github.com/abedmurrar/express). The `1.x`
branch gives exactly the tags etag 1.8.1 gives, for every input (a property
test checks it against the npm package), and differs only in how it gets
there:

  * strict TypeScript in `src/`, compiled to CommonJS (never ESM-only)
  * Node.js 22 or newer, and no dependencies
  * one-shot `crypto.hash()` in place of `createHash().update().digest()`,
    which is faster for small bodies (see Benchmark)

Upstream's 2.0.0 is ESM-only and changes every tag (SHA-256, base-32
sizes), so it is not on this branch. `master` mirrors upstream.

It is not published to npm yet: abedmurrar/express vendors it into
`src/etag`.

This module generates HTTP ETags (as defined in RFC 7232) for use in
HTTP responses.

## Installation

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/). Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```sh
$ npm install etag
```

(That installs upstream's package. This fork isn't on npm yet; see "This fork".)

## API

<!-- eslint-disable no-unused-vars -->

```js
var etag = require('etag')
```

### etag(entity, [options])

Generate a strong ETag for the given entity. This should be the complete
body of the entity. Strings, `Buffer`s, and `fs.Stats` are accepted. By
default, a strong ETag is generated except for `fs.Stats`, which will
generate a weak ETag (this can be overwritten by `options.weak`).

<!-- eslint-disable no-undef -->

```js
res.setHeader('ETag', etag(body))
```

#### Options

`etag` accepts these properties in the options object.

##### weak

Specifies if the generated ETag will include the weak validator mark (that
is, the leading `W/`). The actual entity tag is the same. The default value
is `false`, unless the `entity` is `fs.Stats`, in which case it is `true`.

## Testing

```sh
$ npm test
```

## Benchmark

`npm run bench` compares this fork with etag 1.8.1 on the same inputs
(tinybench). On Node.js 24.17.0, on a shared machine:

| Input | 1.8.1 (ops/s) | fork (ops/s) | fork / 1.8.1 |
|---|---:|---:|---:|
| string, 11 B | 1,154,324 | 2,001,138 | 1.73x |
| string, 2 KB | 428,423 | 484,084 | 1.13x |
| string, 16 KB | 85,368 | 87,730 | 1.03x |
| string, 100 KB | 13,185 | 13,215 | 1.00x |
| Buffer, 2 KB | 531,604 | 632,588 | 1.19x |
| Buffer, 1 MB | 1,775 | 1,757 | 0.99x |
| fs.Stats | 3,512,739 | 3,582,213 | 1.02x |

CI runs it on every pull request and writes the table to the job summary.

## License

[MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/etag/actions/workflows/ci.yml/badge.svg?branch=1.x
[ci-url]: https://github.com/abedmurrar/etag/actions/workflows/ci.yml
