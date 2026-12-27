/**
 * Pure, deterministic memory-management and virtual-memory algorithms
 * powering Chapters 8 & 9 interactive labs and unit tests.
 */

export type FitStrategy = 'first-fit' | 'best-fit' | 'worst-fit'

export interface HoleState {
  id: number
  initialSize: number
  remaining: number
  allocated: Array<{ processId: string; size: number }>
}

export interface FitPlacement {
  processId: string
  size: number
  holeId: number | null
  holeSizeBefore: number | null
  holeSizeAfter: number | null
  waited: boolean
}

export interface FitRunResult {
  strategy: FitStrategy
  placements: FitPlacement[]
  holes: HoleState[]
  allocatedCount: number
  waitingCount: number
  totalFree: number
  largestFreeHole: number
}

/**
 * Simulate dynamic storage allocation (First-fit, Best-fit, or Worst-fit)
 * over an ordered list of free memory partitions (holes).
 */
export function allocateContiguous(
  initialHoles: readonly number[],
  requests: ReadonlyArray<{ id: string; size: number }>,
  strategy: FitStrategy,
): FitRunResult {
  const holes: HoleState[] = initialHoles.map((size, idx) => ({
    id: idx,
    initialSize: size,
    remaining: size,
    allocated: [],
  }))

  const placements: FitPlacement[] = []

  for (const req of requests) {
    let chosenIdx = -1

    if (strategy === 'first-fit') {
      chosenIdx = holes.findIndex((h) => h.remaining >= req.size)
    } else if (strategy === 'best-fit') {
      let bestRem = Number.POSITIVE_INFINITY
      for (let i = 0; i < holes.length; i++) {
        const rem = holes[i]!.remaining
        if (rem >= req.size && rem < bestRem) {
          bestRem = rem
          chosenIdx = i
        }
      }
    } else {
      let worstRem = -1
      for (let i = 0; i < holes.length; i++) {
        const rem = holes[i]!.remaining
        if (rem >= req.size && rem > worstRem) {
          worstRem = rem
          chosenIdx = i
        }
      }
    }

    if (chosenIdx === -1) {
      placements.push({
        processId: req.id,
        size: req.size,
        holeId: null,
        holeSizeBefore: null,
        holeSizeAfter: null,
        waited: true,
      })
    } else {
      const target = holes[chosenIdx]!
      const before = target.remaining
      target.remaining = before - req.size
      target.allocated.push({ processId: req.id, size: req.size })
      placements.push({
        processId: req.id,
        size: req.size,
        holeId: target.id,
        holeSizeBefore: before,
        holeSizeAfter: target.remaining,
        waited: false,
      })
    }
  }

  const totalFree = holes.reduce((sum, h) => sum + h.remaining, 0)
  const largestFreeHole = holes.reduce((max, h) => Math.max(max, h.remaining), 0)
  const waitingCount = placements.filter((p) => p.waited).length

  return {
    strategy,
    placements,
    holes,
    allocatedCount: placements.length - waitingCount,
    waitingCount,
    totalFree,
    largestFreeHole,
  }
}

export interface ContiguousTranslation {
  valid: boolean
  physical: number | null
  reason: 'ok' | 'below-zero' | 'exceeds-limit'
}

/** Hardware relocation + limit check (Ch 8 Slide 8.22): logical < limit -> relocation + logical. */
export function translateContiguous(logical: number, relocation: number, limit: number): ContiguousTranslation {
  if (logical < 0) return { valid: false, physical: null, reason: 'below-zero' }
  if (logical >= limit) return { valid: false, physical: null, reason: 'exceeds-limit' }
  return { valid: true, physical: relocation + logical, reason: 'ok' }
}

/** Hardware base/limit physical range check (Ch 8 Slide 8.6): address >= base && address < base + limit. */
export function checkBaseLimitAddress(address: number, base: number, limit: number): { valid: boolean; reason: 'ok' | 'below-base' | 'at-or-above-end' } {
  if (address < base) return { valid: false, reason: 'below-base' }
  if (address >= base + limit) return { valid: false, reason: 'at-or-above-end' }
  return { valid: true, reason: 'ok' }
}

export interface SegmentEntry {
  segment: number
  label: string
  limit: number
  base: number
}

export interface SegmentTranslation {
  valid: boolean
  physical: number | null
  trap: 'none' | 'illegal-segment' | 'offset-out-of-bounds'
  entry: SegmentEntry | null
}

/** Segmentation hardware translation (Ch 8 Slides 8.31–8.32): s < STLR and 0 <= d < limit -> base + d. */
export function translateSegmentation(
  segment: number,
  offset: number,
  table: readonly SegmentEntry[],
  stlr = table.length,
): SegmentTranslation {
  if (segment < 0 || segment >= stlr) {
    return { valid: false, physical: null, trap: 'illegal-segment', entry: null }
  }
  const entry = table.find((e) => e.segment === segment) ?? null
  if (!entry) {
    return { valid: false, physical: null, trap: 'illegal-segment', entry: null }
  }
  if (offset < 0 || offset >= entry.limit) {
    return { valid: false, physical: null, trap: 'offset-out-of-bounds', entry }
  }
  return { valid: true, physical: entry.base + offset, trap: 'none', entry }
}

export interface PagingSpaceInput {
  logicalPages: number
  pageSizeBytes: number
  physicalFrames: number
  kernelBytes?: number
}

export interface PagingSpaceAnalysis {
  pageNumberBits: number
  offsetBits: number
  frameNumberBits: number
  logicalAddressBits: number
  physicalAddressBits: number
  logicalSpaceBytes: number
  physicalSpaceBytes: number
  kernelFrames: number
  maxUserPages: number
}

/** Bit-level paging space calculator (Ch 8 Slides 8.37, 8.40–8.41, Finals 2015/2020/2023). */
export function analyzePagingSpace({
  logicalPages,
  pageSizeBytes,
  physicalFrames,
  kernelBytes = 0,
}: PagingSpaceInput): PagingSpaceAnalysis {
  const offsetBits = Math.round(Math.log2(pageSizeBytes))
  const pageNumberBits = Math.round(Math.log2(logicalPages))
  const frameNumberBits = Math.round(Math.log2(physicalFrames))
  const kernelFrames = kernelBytes > 0 ? Math.ceil(kernelBytes / pageSizeBytes) : 0
  return {
    pageNumberBits,
    offsetBits,
    frameNumberBits,
    logicalAddressBits: pageNumberBits + offsetBits,
    physicalAddressBits: frameNumberBits + offsetBits,
    logicalSpaceBytes: logicalPages * pageSizeBytes,
    physicalSpaceBytes: physicalFrames * pageSizeBytes,
    kernelFrames,
    maxUserPages: Math.max(0, physicalFrames - kernelFrames),
  }
}

/** Internal fragmentation in the last frame of a paged process (Ch 8 Slide 8.41). */
export function calcPagingInternalFragmentation(processBytes: number, pageSizeBytes: number) {
  const fullPages = Math.floor(processBytes / pageSizeBytes)
  const remainder = processBytes % pageSizeBytes
  const framesNeeded = remainder === 0 ? fullPages : fullPages + 1
  const wastedBytes = remainder === 0 ? 0 : pageSizeBytes - remainder
  return { fullPages, remainder, framesNeeded, wastedBytes }
}

/**
 * TLB Effective Access Time (Ch 8 Slide 8.47 — Dr. Khaled Wassif's exact formula):
 * EAT = (m + ε)α + (2m + ε)(1 - α) = 2m + ε - mα
 */
export function calcTlbEat(alpha: number, memNs: number, tlbNs: number): number {
  return (memNs + tlbNs) * alpha + (2 * memNs + tlbNs) * (1 - alpha)
}

/**
 * Demand Paging Effective Access Time (Ch 9 Slide 9.20):
 * EAT = (1 - p) * ma + p * faultServiceTime
 */
export function calcDemandPagingEat(faultRate: number, memAccessNs: number, faultServiceNs: number): number {
  return (1 - faultRate) * memAccessNs + faultRate * faultServiceNs
}

export type ReplacementAlgorithm = 'fifo' | 'opt' | 'lru' | 'clock'

export interface ReplacementStep<T extends string | number = number> {
  index: number
  ref: T
  frames: Array<T | null>
  refBits?: number[]
  clockPointer?: number
  hit: boolean
  replaced: boolean
  victim: T | null
}

export interface ReplacementResult<T extends string | number = number> {
  algorithm: ReplacementAlgorithm
  frameCount: number
  steps: Array<ReplacementStep<T>>
  pageFaults: number
  pageHits: number
  /** Faults that evicted an existing page (excludes initial fills of empty frames). */
  pageReplacements: number
}

/**
 * Simulate FIFO, Optimal (OPT), LRU, or Second-Chance (Clock) page replacement.
 * Frames start empty (null), so initial unique pages fault without counting as replacements.
 */
export function simulatePageReplacement<T extends string | number>(
  refString: readonly T[],
  frameCount: number,
  algorithm: ReplacementAlgorithm,
): ReplacementResult<T> {
  const frames: Array<T | null> = Array.from({ length: frameCount }, () => null)
  const loadedAt: number[] = Array.from({ length: frameCount }, () => -1)
  const lastUsedAt: number[] = Array.from({ length: frameCount }, () => -1)
  const refBits: number[] = Array.from({ length: frameCount }, () => 0)
  let clockPtr = 0
  let fifoNext = 0

  const steps: Array<ReplacementStep<T>> = []
  let pageFaults = 0
  let pageReplacements = 0

  for (let i = 0; i < refString.length; i++) {
    const ref = refString[i]!
    const existingIdx = frames.indexOf(ref)

    if (existingIdx !== -1) {
      lastUsedAt[existingIdx] = i
      if (algorithm === 'clock') refBits[existingIdx] = 1
      steps.push({
        index: i,
        ref,
        frames: [...frames],
        ...(algorithm === 'clock' ? { refBits: [...refBits], clockPointer: clockPtr } : {}),
        hit: true,
        replaced: false,
        victim: null,
      })
      continue
    }

    // Page fault
    pageFaults++
    const emptyIdx = frames.indexOf(null)
    let targetIdx: number
    let victim: T | null = null
    let replaced = false

    if (emptyIdx !== -1) {
      targetIdx = emptyIdx
      if (algorithm === 'fifo') {
        fifoNext = (emptyIdx + 1) % frameCount
      } else if (algorithm === 'clock') {
        refBits[targetIdx] = 1
        clockPtr = (emptyIdx + 1) % frameCount
      }
    } else {
      replaced = true
      pageReplacements++

      if (algorithm === 'fifo') {
        targetIdx = fifoNext
        fifoNext = (fifoNext + 1) % frameCount
      } else if (algorithm === 'lru') {
        targetIdx = 0
        for (let f = 1; f < frameCount; f++) {
          if (lastUsedAt[f]! < lastUsedAt[targetIdx]!) targetIdx = f
        }
      } else if (algorithm === 'opt') {
        targetIdx = 0
        let farthestNext = -1
        for (let f = 0; f < frameCount; f++) {
          const nextUse = refString.indexOf(frames[f]!, i + 1)
          if (nextUse === -1) {
            targetIdx = f
            break
          }
          if (nextUse > farthestNext) {
            farthestNext = nextUse
            targetIdx = f
          }
        }
      } else {
        // Second-chance (Clock)
        while (refBits[clockPtr] === 1) {
          refBits[clockPtr] = 0
          clockPtr = (clockPtr + 1) % frameCount
        }
        targetIdx = clockPtr
        refBits[targetIdx] = 1
        clockPtr = (clockPtr + 1) % frameCount
      }

      victim = frames[targetIdx]!
    }

    frames[targetIdx] = ref
    loadedAt[targetIdx] = i
    lastUsedAt[targetIdx] = i

    steps.push({
      index: i,
      ref,
      frames: [...frames],
      ...(algorithm === 'clock' ? { refBits: [...refBits], clockPointer: clockPtr } : {}),
      hit: false,
      replaced,
      victim,
    })
  }

  return {
    algorithm,
    frameCount,
    steps,
    pageFaults,
    pageHits: refString.length - pageFaults,
    pageReplacements,
  }
}

/**
 * Proportional frame allocation (Ch 9 Slide 9.48): a_i = (s_i / S) * m, rounded so the shares
 * always total m. Spare frames go to the largest fractions; equal fractions go in listing order.
 */
export function allocateFramesProportional(totalFrames: number, sizes: readonly number[]): number[] {
  const totalSize = sizes.reduce((sum, s) => sum + s, 0)
  if (totalSize <= 0) return sizes.map(() => 0)
  const exact = sizes.map((s) => (s / totalSize) * totalFrames)
  const shares = exact.map(Math.floor)
  const spare = totalFrames - shares.reduce((sum, share) => sum + share, 0)
  exact
    .map((value, index) => ({ index, fraction: value - Math.floor(value) }))
    .sort((a, b) => b.fraction - a.fraction || a.index - b.index)
    .slice(0, spare)
    .forEach(({ index }) => {
      shares[index]! += 1
    })
  return shares
}

/** Working-set window WSS at 0-based reference index `endIndex` with window size `delta`. */
export function computeWorkingSet<T extends string | number>(
  refString: readonly T[],
  endIndex: number,
  delta: number,
): { startIndex: number; endIndex: number; window: T[]; pages: T[]; wss: number } {
  const clampedEnd = Math.max(0, Math.min(refString.length - 1, endIndex))
  const startIndex = Math.max(0, clampedEnd - Math.max(1, delta) + 1)
  const window = refString.slice(startIndex, clampedEnd + 1)
  const pages = [...new Set(window)]
  return { startIndex, endIndex: clampedEnd, window, pages, wss: pages.length }
}
