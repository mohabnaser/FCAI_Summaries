import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { LanguageProvider } from '../../context/LanguageContext'
import {
  ArabicNote,
  BilingualCell,
  BilingualInline,
  BilingualProse,
  FeedbackText,
  ModelAnswerView,
  RichText,
  hasDistinctArabic,
} from './Text'
import { LanguageToggle } from './LanguageToggle'

describe('language modes', () => {
  it('starts in English and adds the Egyptian Arabic explanation on request', () => {
    const { container } = render(
      <LanguageProvider>
        <BilingualProse
          text={{ en: 'The kernel is always resident.', ar: 'الـ kernel دايمًا resident.' }}
        />
        <LanguageToggle />
      </LanguageProvider>,
    )

    expect(screen.getByText('The kernel is always resident.')).toBeInTheDocument()
    expect(container.querySelector('.arabic-note')).toBeNull()
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(screen.getByRole('button', { name: 'EN + عربي' }))

    expect(container.querySelector('.arabic-note')?.textContent).toBe('الـ kernel دايمًا resident.')
    expect(screen.getByText('The kernel is always resident.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'EN + عربي' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )

    fireEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(container.querySelector('.arabic-note')).toBeNull()
  })

  it('renders compact labels on mobile', () => {
    render(
      <LanguageProvider>
        <LanguageToggle compact />
      </LanguageProvider>,
    )
    expect(screen.getByRole('button', { name: 'EN' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'عربي' })).toBeInTheDocument()
  })
})

describe('RichText formatting', () => {
  it('renders bold, code, italic, and highlight spans cleanly', () => {
    const { container } = render(
      <p>
        <RichText text="Use **kernel**, `fork()`, *strictly* for ==maximum flexibility==." />
      </p>,
    )
    expect(container.querySelector('strong')?.textContent).toBe('kernel')
    expect(container.querySelector('code')?.textContent).toBe('fork()')
    expect(container.querySelector('em')?.textContent).toBe('strictly')
    expect(container.querySelector('mark')?.textContent).toBe('maximum flexibility')
  })

  it('does not turn C pointers, comments, or multiplication into italics', () => {
    const { container } = render(
      <p>
        <RichText text="wait(semaphore *S) and signal(semaphore *S) /* atomic */ 2 * 3 * 4" />
      </p>,
    )
    expect(container.querySelector('em')).toBeNull()
    expect(container.textContent).toBe(
      'wait(semaphore *S) and signal(semaphore *S) /* atomic */ 2 * 3 * 4',
    )
  })
})

describe('RTL BiDi isolation', () => {
  it('wraps formulas, arrows, and technical runs in <bdi dir="ltr"> inside ArabicNote', () => {
    const { container } = render(
      <ArabicNote text="المعادلة: τ(n+1) = α·t(n) + (1 − α)·τ(n) والانتقال new → ready → running بزمن < 1 s." />,
    )
    const bdis = [...container.querySelectorAll('bdi[dir="ltr"]')].map((el) => el.textContent)
    expect(bdis).toContain('τ(n+1) = α·t(n) + (1 − α)·τ(n)')
    expect(bdis).toContain('new → ready → running')
    expect(bdis).toContain('< 1 s')
  })

  it('keeps surrounding Arabic parentheses outside <bdi> while keeping balanced LTR parens inside', () => {
    const { container } = render(
      <ArabicNote text="الـ process (اللي في ready) بتنادي fork() وتستنى (P1, 4 ms)." />,
    )
    const bdis = [...container.querySelectorAll('bdi[dir="ltr"]')].map((el) => el.textContent)
    expect(bdis).toContain('process')
    expect(bdis).toContain('ready')
    expect(bdis).toContain('fork()')
    expect(bdis).toContain('(P1, 4 ms)')
  })

  it('keeps multi-token backtick arrow chains inside a single LTR <bdi> run', () => {
    const { container } = render(
      <ArabicNote text="مستوياته (`application` → `resident system` → `MS-DOS drivers`) مش مفصولة كويس." />,
    )
    const bdis = [...container.querySelectorAll('bdi[dir="ltr"]')]
    const chain = bdis.find((el) => el.textContent?.includes('→'))
    expect(chain).toBeDefined()
    expect(chain?.textContent).toBe('application → resident system → MS-DOS drivers')
    expect([...(chain?.querySelectorAll('code') ?? [])].map((el) => el.textContent)).toEqual([
      'application',
      'resident system',
      'MS-DOS drivers',
    ])
  })

  it('keeps short code pills and hyphenated English terms nowrap to prevent mid-token line splits', () => {
    const { container } = render(
      <ArabicNote text="الـ Second-Chance مع `m = 40` و `EAT = (1 − p) × ma + p × faultTime`." />,
    )
    const codes = [...container.querySelectorAll('code')]
    expect(codes[0]?.className).toContain('code-pill-nowrap')
    expect(codes[1]?.className).not.toContain('code-pill-nowrap')
    const sc = [...container.querySelectorAll('bdi')].find((el) => el.textContent === 'Second-Chance')
    expect(sc?.className).toContain('code-pill-nowrap')
  })
})

describe('BilingualCell & ModelAnswerView', () => {
  it('renders stacked bilingual cells cleanly in EN + عربي mode and hides Arabic in EN mode', () => {
    const { container } = render(
      <LanguageProvider>
        <LanguageToggle />
        <BilingualCell text={{ en: '**Main Memory**', ar: '**الذاكرة الرئيسية**' }} />
      </LanguageProvider>,
    )
    expect(container.querySelector('.bilingual-cell-en')?.textContent).toBe('Main Memory')
    expect(container.querySelector('.bilingual-cell-ar')).toBeNull()

    fireEvent.click(screen.getByRole('button', { name: 'EN + عربي' }))
    expect(container.querySelector('.bilingual-cell-ar')?.textContent).toBe('الذاكرة الرئيسية')
    expect(container.querySelector('.bilingual-cell-ar')).toHaveAttribute('dir', 'rtl')
  })

  it('formats bulleted model answers and fenced code blocks cleanly', () => {
    const { container } = render(
      <ModelAnswerView
        text={'- **Dual mode:** User (`1`) and Kernel (`0`).\n- **Protection:** Traps illegal ops.\n```c\nwait(S);\n```'}
      />,
    )
    expect(container.querySelectorAll('ul li')).toHaveLength(2)
    expect(container.querySelector('pre code')?.textContent?.trim()).toBe('wait(S);')
  })
})

describe('auto-dedup guard and compact feedback', () => {
  it('skips identical EN/AR or bare dash duplicates in BilingualProse and BilingualInline', () => {
    expect(hasDistinctArabic({ en: '**Registers**', ar: 'registers' })).toBe(false)
    expect(hasDistinctArabic({ en: '—', ar: '—' })).toBe(false)
    expect(hasDistinctArabic({ en: 'Kernel', ar: 'الـ kernel هو قلب النظام' })).toBe(true)

    const { container } = render(
      <LanguageProvider>
        <LanguageToggle />
        <BilingualProse text={{ en: 'fork()', ar: 'fork()' }} />
        <BilingualInline text={{ en: '—', ar: '—' }} />
        <BilingualInline text={{ en: 'Kernel', ar: 'قلب النظام' }} />
      </LanguageProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'EN + عربي' }))

    expect(container.querySelector('.arabic-note')).toBeNull()
    const inlineAr = container.querySelectorAll('.ar-inline')
    expect(inlineAr).toHaveLength(1)
    expect(inlineAr[0]?.textContent).toBe('قلب النظام')
  })

  it('renders FeedbackText without <details> clutter when compact is true', () => {
    const { container } = render(
      <LanguageProvider>
        <LanguageToggle />
        <FeedbackText
          compact
          text={{ en: 'FCFS never causes starvation.', ar: 'الـ FCFS عمره ما يعمل starvation.' }}
        />
      </LanguageProvider>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'EN + عربي' }))

    expect(container.querySelector('details')).toBeNull()
    expect(container.querySelector('.ar-inline')?.textContent).toBe(
      'الـ FCFS عمره ما يعمل starvation.',
    )
    expect(screen.getByText('FCFS never causes starvation.')).toBeInTheDocument()
  })
})
