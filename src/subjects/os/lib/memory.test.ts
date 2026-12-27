import { describe, expect, it } from 'vitest'
import {
  allocateContiguous,
  allocateFramesProportional,
  analyzePagingSpace,
  calcDemandPagingEat,
  calcPagingInternalFragmentation,
  calcTlbEat,
  checkBaseLimitAddress,
  computeWorkingSet,
  simulatePageReplacement,
  translateContiguous,
  translateSegmentation,
  type SegmentEntry,
} from './memory'

describe('Chapter 8 memory algorithms', () => {
  it('matches Slide 8.5–8.6 base/limit and Slide 8.13 MMU dynamic relocation', () => {
    expect(checkBaseLimitAddress(300040, 300040, 120900).valid).toBe(true)
    expect(checkBaseLimitAddress(420939, 300040, 120900).valid).toBe(true)
    expect(checkBaseLimitAddress(420940, 300040, 120900)).toEqual({ valid: false, reason: 'at-or-above-end' })
    expect(checkBaseLimitAddress(299999, 300040, 120900)).toEqual({ valid: false, reason: 'below-base' })

    expect(translateContiguous(346, 14000, 1000)).toEqual({ valid: true, physical: 14346, reason: 'ok' })
    expect(translateContiguous(1000, 14000, 1000)).toEqual({ valid: false, physical: null, reason: 'exceeds-limit' })
  })

  it('reproduces Final 2017 Q6 / Final 2019 Spring Q7 (First-fit, Best-fit, Worst-fit official key)', () => {
    const holes = [100, 500, 200, 300, 600]
    const reqs = [
      { id: 'P1', size: 212 },
      { id: 'P2', size: 417 },
      { id: 'P3', size: 112 },
      { id: 'P4', size: 426 },
    ]

    const first = allocateContiguous(holes, reqs, 'first-fit')
    expect(first.placements.map((p) => p.holeId)).toEqual([1, 4, 1, null])
    expect(first.waitingCount).toBe(1)

    const best = allocateContiguous(holes, reqs, 'best-fit')
    expect(best.placements.map((p) => p.holeId)).toEqual([3, 1, 2, 4])
    expect(best.waitingCount).toBe(0)

    const worst = allocateContiguous(holes, reqs, 'worst-fit')
    expect(worst.placements.map((p) => p.holeId)).toEqual([4, 1, 4, null])
    expect(worst.waitingCount).toBe(1)
  })

  it('reproduces Final 2020 Q3.69–Q3.71 single-process dynamic allocation queries', () => {
    const holes = [100, 500, 300, 600]
    expect(allocateContiguous(holes, [{ id: 'P', size: 228 }], 'best-fit').placements[0]!.holeSizeBefore).toBe(300)
    expect(allocateContiguous(holes, [{ id: 'P', size: 112 }], 'worst-fit').placements[0]!.holeSizeBefore).toBe(600)
    expect(allocateContiguous(holes, [{ id: 'P', size: 112 }], 'first-fit').placements[0]!.holeSizeBefore).toBe(500)
  })

  it('reproduces Slide 8.34 segmentation table translation & traps', () => {
    const table: SegmentEntry[] = [
      { segment: 0, label: 'subroutine', limit: 1000, base: 1400 },
      { segment: 1, label: 'Sqrt', limit: 400, base: 6300 },
      { segment: 2, label: 'main program', limit: 400, base: 4300 },
      { segment: 3, label: 'stack', limit: 1100, base: 3200 },
      { segment: 4, label: 'symbol table', limit: 1000, base: 4700 },
    ]
    expect(translateSegmentation(2, 53, table).physical).toBe(4353)
    expect(translateSegmentation(3, 852, table).physical).toBe(4052)
    expect(translateSegmentation(0, 1222, table)).toMatchObject({ valid: false, trap: 'offset-out-of-bounds' })
    expect(translateSegmentation(5, 10, table)).toMatchObject({ valid: false, trap: 'illegal-segment' })
  })

  it('reproduces paging bit calculations (Finals 2015 Q7, 2020 Q3.67–68, 2023 Q3.65–67) & Slide 8.41 internal fragmentation', () => {
    // Final 2015 Q7: 8 pages × 1024 words, 32 frames -> 13-bit logical, 15-bit physical
    const f2015 = analyzePagingSpace({ logicalPages: 8, pageSizeBytes: 1024, physicalFrames: 32 })
    expect(f2015.logicalAddressBits).toBe(13)
    expect(f2015.physicalAddressBits).toBe(15)

    // Final 2020 Q3.67–68: 8 pages × 2 KB, 64 frames -> 14-bit logical, 17-bit physical
    const f2020 = analyzePagingSpace({ logicalPages: 8, pageSizeBytes: 2048, physicalFrames: 64 })
    expect(f2020.logicalAddressBits).toBe(14)
    expect(f2020.physicalAddressBits).toBe(17)

    // Final 2023 Q3.65–67: 64 KB RAM / 16 frames = 4 KB page (12 offset bits), 12 KB kernel -> 13 max user pages
    const f2023 = analyzePagingSpace({ logicalPages: 16, pageSizeBytes: 4096, physicalFrames: 16, kernelBytes: 12288 })
    expect(f2023.offsetBits).toBe(12)
    expect(f2023.kernelFrames).toBe(3)
    expect(f2023.maxUserPages).toBe(13)

    // Slide 8.41: 72,766 bytes with 2,048-byte pages -> 36 frames, 962 bytes wasted
    expect(calcPagingInternalFragmentation(72766, 2048)).toEqual({
      fullPages: 35,
      remainder: 1086,
      framesNeeded: 36,
      wastedBytes: 962,
    })
  })

  it('reproduces Slide 8.47 TLB Effective Access Time (Dr. Wassif m=100ns, ε=20ns)', () => {
    expect(calcTlbEat(0.8, 100, 20)).toBeCloseTo(140, 5)
    expect(calcTlbEat(0.99, 100, 20)).toBeCloseTo(121, 5)
  })
})

describe('Chapter 9 virtual memory & page replacement algorithms', () => {
  it('reproduces Slide 9.21 Demand Paging EAT calculation', () => {
    expect(calcDemandPagingEat(0.001, 200, 8_000_000)).toBeCloseTo(8199.8, 1)
    expect(calcDemandPagingEat(1 / 400_000, 200, 8_000_000)).toBeCloseTo(220, 0)
  })

  it('reproduces Finals 2015/2017/2019 Spring Q8 (20-ref) and Final 2023/2024 (22-ref) 3-frame results', () => {
    const ref20 = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]
    const ref22 = [7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1]

    for (const ref of [ref20, ref22]) {
      const fifo = simulatePageReplacement(ref, 3, 'fifo')
      const opt = simulatePageReplacement(ref, 3, 'opt')
      const lru = simulatePageReplacement(ref, 3, 'lru')
      expect(fifo.pageFaults).toBe(15)
      expect(fifo.pageReplacements).toBe(12)
      expect(opt.pageFaults).toBe(9)
      expect(lru.pageFaults).toBe(12)
    }
  })

  it('reproduces Final 2019 Fall Q8 official key (4 frames: faults & replacements)', () => {
    const ref = [1, 2, 3, 4, 7, 6, 3, 2, 1, 2, 3, 6, 2, 1, 5, 6, 2, 1, 2, 3]
    expect(simulatePageReplacement(ref, 4, 'fifo')).toMatchObject({ pageFaults: 14, pageReplacements: 10 })
    expect(simulatePageReplacement(ref, 4, 'lru')).toMatchObject({ pageFaults: 10, pageReplacements: 6 })
    expect(simulatePageReplacement(ref, 4, 'opt')).toMatchObject({ pageFaults: 8, pageReplacements: 4 })
  })

  it('reproduces Final 2016 Q9 (5 frames: FIFO=10, OPT=7, LRU=8)', () => {
    const ref = [1, 2, 3, 4, 2, 1, 5, 6, 2, 1, 2, 3, 7, 6, 3, 2, 1, 2, 3, 6]
    expect(simulatePageReplacement(ref, 5, 'fifo').pageFaults).toBe(10)
    expect(simulatePageReplacement(ref, 5, 'opt').pageFaults).toBe(7)
    expect(simulatePageReplacement(ref, 5, 'lru').pageFaults).toBe(8)
  })

  it('reproduces Final 2020 Q3.72–75 & Slide 9.35 Belady anomaly string', () => {
    const ref = ['A', 'B', 'C', 'D', 'A', 'B', 'E', 'A', 'B', 'C', 'D', 'E']
    expect(simulatePageReplacement(ref, 3, 'fifo').pageFaults).toBe(9)
    expect(simulatePageReplacement(ref, 3, 'lru').pageReplacements).toBe(7)
    expect(simulatePageReplacement(ref, 3, 'opt').pageFaults).toBe(7)
    const fifo4 = simulatePageReplacement(ref, 4, 'fifo')
    expect(fifo4.pageFaults).toBe(10) // Belady's anomaly: 10 > 9!
    expect(fifo4.pageReplacements).toBe(6)
  })

  it('proves Second-Chance (Clock) also exhibits Belady anomaly mathematically', () => {
    const ref = [5, 2, 6, 6, 3, 5, 6, 5, 4, 5, 1, 6, 4, 2, 4]
    const c3 = simulatePageReplacement(ref, 3, 'clock').pageFaults
    const c4 = simulatePageReplacement(ref, 4, 'clock').pageFaults
    expect(c4).toBeGreaterThan(c3)
  })

  it('reproduces Slide 9.48 & Final 2024 Q1.37 proportional allocation and Slide 9.56 working set', () => {
    expect(allocateFramesProportional(64, [10, 127])).toEqual([5, 59])
    expect(allocateFramesProportional(128, [30, 215])).toEqual([16, 112])
    // Shares never exceed the available frames, even when several fractions would round up.
    expect(allocateFramesProportional(36, [10, 70])).toEqual([5, 31])
    expect(allocateFramesProportional(10, [1, 1, 2])).toEqual([3, 2, 5])

    const wsRef = [2, 6, 1, 5, 7, 7, 7, 7, 5, 1, 6, 2, 3, 4, 1, 2, 3, 4, 4, 4, 3, 4, 3, 4, 4, 4]
    const t1 = computeWorkingSet(wsRef, 9, 10)
    expect(t1.wss).toBe(5)
    expect([...t1.pages].sort()).toEqual([1, 2, 5, 6, 7])
    const t2 = computeWorkingSet(wsRef, 25, 10)
    expect(t2.wss).toBe(2)
    expect([...t2.pages].sort()).toEqual([3, 4])
  })
})
