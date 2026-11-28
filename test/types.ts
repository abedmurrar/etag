// The hand-written index.d.ts and the implementation's types must describe
// the same function: each is assignable to the other.
import etag = require('..')
import type { ETag, Options, StatsLike } from '../src/index'
import { Buffer } from 'node:buffer'
import { statSync } from 'node:fs'

const declared: ETag = etag
const implemented: typeof etag = null as unknown as ETag
void declared
void implemented

const o1: Options = {} as etag.Options
const o2: etag.Options = {} as Options
const s1: StatsLike = {} as etag.StatsLike
const s2: etag.StatsLike = {} as StatsLike
void [o1, o2, s1, s2]

// what @types/etag users write
etag('body')
etag(Buffer.from('body'), { weak: true })
etag(statSync(__filename), { weak: undefined })

// @ts-expect-error numbers are not entities
etag(4)
// @ts-expect-error weak is a boolean
etag('body', { weak: 'yes' })
