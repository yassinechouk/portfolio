import { describe, expect, it } from 'vitest'
import { content } from './index'
import { isPlaceholderKey } from '../sections/contactSubmit'
import { validateContent } from './validate'

describe('shipped content', () => {
  it('validates', () => {
    expect(validateContent(content)).toEqual([])
  })

  it('ships a real Web3Forms access key (not a placeholder)', () => {
    const key = content.contact.form.accessKey
    expect(isPlaceholderKey(key)).toBe(false)
    expect(key).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
  })

  it('has 3 to 6 projects and at least 1 experience', () => {
    expect(content.projects.length).toBeGreaterThanOrEqual(3)
    expect(content.projects.length).toBeLessThanOrEqual(6)
    expect(content.experience.length).toBeGreaterThanOrEqual(1)
  })

  it('ships the hardware role, the buck converter first and three featured projects', () => {
    expect(content.about.role).toBe('Embedded Systems & Hardware Engineering Student')
    expect(content.about.highlights).toEqual(['Real-time firmware', 'PCB & power electronics', 'Hardware-in-the-loop testing'])
    expect(content.projects.map((p) => p.id)).toEqual([
      'buck-pi5',
      'freertos-inspector',
      'ota-bootloader',
      'trackify',
      'aqua-genius',
    ])
    expect(content.projects.filter((p) => p.featured)).toHaveLength(3)
    const buck = content.projects[0]
    expect(buck.metrics).toEqual(['5.17 V / 5 A', '94.7 % efficiency (simulated)', 'Output ≤ 6.2 V with a shorted MOSFET', '4-layer PCB, DRC clean'])
    expect(buck.media[0].src).toBe('projects/buck-pi5/pcb-3d.webp')
  })

  it('keeps the testing skill id but labels it Hardware & testing', () => {
    const g = content.skills.find((s) => s.id === 'testing')!
    expect(g.label).toBe('Hardware & testing')
    expect(g.items).toEqual([
      'KiCad (schematic + 4-layer PCB)',
      'LTspice / ngspice',
      'Power electronics',
      'Analog design',
      'Hardware-in-the-loop (HIL)',
      'On-target debugging',
      'Oscilloscope',
      'Logic analyzer',
    ])
  })

  it('has the six skill ids exactly once', () => {
    for (const id of ['languages', 'platforms', 'firmware', 'protocols', 'tools', 'testing']) {
      expect(content.skills.filter((s) => s.id === id), id).toHaveLength(1)
    }
    expect(content.skills).toHaveLength(6)
  })

  it('uses the real contact values', () => {
    expect(content.contact.email).toBe('yassine.chouk@insat.ucar.tn')
    expect(content.contact.phone).toBe('+216 21 691 995')
    expect(content.about.links.linkedin).toBe('https://www.linkedin.com/in/yassine-chouk-8ba806312/')
    expect(content.about.links.github).toBe('https://github.com/yassinechouk')
  })
})
