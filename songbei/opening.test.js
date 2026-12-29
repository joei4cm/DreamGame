import test from 'node:test'
import assert from 'node:assert/strict'
import { expressionCode } from './humanDetails.js'
import { opening } from './opening.js'

// Exercise keyboard focus and touch previews without requiring WebGL in CI.
function menu(t, saved = false) {
  function node() {
    const classes = new Set()
    return {
      children: [],
      classList: {
        toggle: (name, on) => (on ? classes.add(name) : classes.delete(name)),
        contains: (name) => classes.has(name),
      },
      focus() {
        if (document.activeElement === this) return
        document.activeElement = this
        this.onfocus?.()
      },
      querySelector() {
        return this.children[0]
      },
      querySelectorAll() {
        return this.children
      },
    }
  }
  const elements = Object.fromEntries(
    'start roles files castSwitch careers cases roam returnTitle'.split(' ').map((id) => [id, node()]),
  )
  const { start, roles, files, roam, careers, cases, castSwitch } = elements
  start.children = [roam, careers, cases]
  roam.children = [node()]
  roles.children = Array.from({ length: 3 }, node)
  files.children = Array.from({ length: 4 }, node)
  castSwitch.children = [node(), node()]
  globalThis.document = { body: node(), getElementById: (id) => elements[id] }
  t.after(() => {
    delete globalThis.document
  })
  let current
  const controller = opening({
    highlight: (i) => {
      current = i
    },
    refresh() {},
    hasDrive: () => saved,
  })
  return { ...elements, controller, preview: () => current }
}
test('选角可以循环预览；离开后键盘焦点回到对应入口', (t) => {
  const m = menu(t)
  m.careers.onclick()
  assert.equal(m.preview(), 0)
  m.castSwitch.children[0].onclick()
  assert.equal(m.preview(), 2)
  m.controller.key({ key: 'ArrowDown', preventDefault() {} })
  assert.equal(m.preview(), 0)
  m.controller.key({ key: 'Escape' })
  assert.equal(document.activeElement, m.careers)
  assert.equal(m.roles.hidden, true)
  assert.equal(document.body.classList.contains('casting'), false)
})
test('已有自由驾驶存档时保留续玩入口，案件不会点亮选角相机', (t) => {
  const m = menu(t, true)
  assert.equal(m.roam.children[0].textContent, '继续自由驾驶')
  m.cases.onclick()
  assert.deepEqual([m.start.hidden, m.roles.hidden, m.files.hidden], [true, true, false])
  assert.equal(m.preview(), undefined)
  m.returnTitle.onclick()
  assert.equal(document.activeElement, m.cases)
  m.careers.onclick()
  m.controller.reset()
  assert.deepEqual([m.start.hidden, m.roles.hidden, m.files.hidden], [false, true, true])
})

test('停止重绘的选角预览不会定格在闭眼瞬间，正常表演依旧眨眼', () => {
  for (const role of [0, 1, 2]) {
    const lids = (still) => (expressionCode(1.57, 0, role, 1, false, false, { still }) >> 16) & 31
    assert.equal(lids(true), 0)
    assert.equal(lids(false), 31)
  }
})
