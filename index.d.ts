/// <reference types="node" />

import type { Buffer } from 'node:buffer'

// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/etag 1.8 (DefinitelyTyped, MIT), so code
// typed against @types/etag compiles unchanged.

/**
 * Create a simple ETag: weak for stats objects, strong for strings and
 * Buffers, unless `options.weak` says otherwise.
 */
declare function etag(entity: string | Buffer | etag.StatsLike, options?: etag.Options): string

declare namespace etag {
  interface Options {
    /** A weak (`W/`) tag. The default is weak for stats and strong otherwise. */
    weak?: boolean | undefined
  }

  /** An `fs.Stats`, or an object with its four fields. */
  interface StatsLike {
    ctime: Date
    mtime: Date
    ino: number
    size: number
  }
}

export = etag
