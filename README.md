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
  * strings skip the stats check and the type check, which can't apply to
    them: about 470 fewer instructions per call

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
const etag = require('etag')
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
| string, 11 B | 1,143,528 | 2,109,244 | 1.84x |
| string, 2 KB | 430,374 | 510,237 | 1.19x |
| string, 16 KB | 87,442 | 92,899 | 1.06x |
| string, 100 KB | 13,703 | 13,744 | 1.00x |
| Buffer, 2 KB | 536,599 | 650,698 | 1.21x |
| Buffer, 1 MB | 1,846 | 1,835 | 0.99x |
| fs.Stats | 3,632,165 | 3,764,501 | 1.04x |

CI runs it on every pull request and writes the table to the job summary.

## License

[MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/etag/actions/workflows/ci.yml/badge.svg?branch=1.x
[ci-url]: https://github.com/abedmurrar/etag/actions/workflows/ci.yml
