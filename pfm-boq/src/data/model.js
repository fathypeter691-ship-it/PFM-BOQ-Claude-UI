export const WORKSPACES = {
  structural: ['excavation', 'backfill', 'plain', 'rc', 'steel', 'formwork'],
  architectural: ['block', 'walls', 'openings'],
  finishing: ['plasterIn', 'plasterOut', 'paint', 'ceramic', 'skirting', 'gypsum', 'waterproof'],
  doors: ['doorsWin']
}
const n = (v) => parseFloat(v) || 0
export function calc(r) {
  const dims = [r.count, r.l, r.w, r.h].filter((v) => v !== '' && v != null).map(n)
  const gross = dims.length ? dims.reduce((a, b) => a * b, 1) : 0
  const net = gross - n(r.ded)
  return { gross, net, final: net * (1 + n(r.waste) / 100) }
}
let id = 100
export const newRow = (o = {}) => ({ id: ++id, code: '', desc: '', unit: 'm3', count: '', l: '', w: '', h: '', ded: '', waste: '', notes: '', done: false, ...o })
export const SAMPLE = {
  excavation: [
    newRow({ code: 'ST-001', desc: 'حفر قواعد منفصلة', count: 12, l: 2.5, w: 2.5, h: 1.8, waste: 5, done: true }),
    newRow({ code: 'ST-002', desc: 'حفر سملات', count: 8, l: 5, w: 0.4, h: 0.8, waste: 5 })
  ],
  rc: [
    newRow({ code: 'ST-101', desc: 'أعمدة الدور الأرضي', count: 16, l: 0.3, w: 0.6, h: 3.2, waste: 2, done: true }),
    newRow({ code: 'ST-102', desc: 'كمرات سقف الأرضي', count: 10, l: 5.2, w: 0.25, h: 0.6, ded: 0.4, waste: 2 }),
    newRow({ code: 'ST-103', desc: 'بلاطة مصمتة', count: 1, l: 18, w: 12, h: 0.18, waste: 2 })
  ],
  block: [newRow({ code: 'AR-001', desc: 'مباني طوب أحمر 25 سم', unit: 'm2', count: 1, l: 62, h: 3.2, ded: 24.5, waste: 5 })],
  plasterIn: [
    newRow({ code: 'FN-001', desc: 'بياض داخلي — غرف', unit: 'm2', count: 6, l: 14, h: 3, ded: 18, waste: 8, done: true }),
    newRow({ code: 'FN-002', desc: 'بياض داخلي — ممرات', unit: 'm2', count: 2, l: 22, h: 3, ded: 140, waste: 8, notes: 'راجع الخصم' })
  ],
  doorsWin: [newRow({ code: 'DW-001', desc: 'باب خشب 90×210', unit: 'no', count: 14, waste: 0 })]
}
export const COLS = [
  { k: 'done', w: 44, type: 'check' },
  { k: 'code', w: 90, type: 'text' },
  { k: 'desc', w: 240, type: 'text' },
  { k: 'unit', w: 64, type: 'text' },
  { k: 'count', w: 70, type: 'num' },
  { k: 'l', w: 76, type: 'num' },
  { k: 'w', w: 76, type: 'num' },
  { k: 'h', w: 76, type: 'num' },
  { k: 'gross', w: 96, type: 'calc' },
  { k: 'ded', w: 76, type: 'num' },
  { k: 'net', w: 96, type: 'calc' },
  { k: 'waste', w: 76, type: 'num' },
  { k: 'final', w: 104, type: 'calc' },
  { k: 'notes', w: 200, type: 'text' }
]
