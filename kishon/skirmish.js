import { troop } from './battle.js'
import { projects } from './strategy.js'

export function chooseForces(chapter, side, launch) {
  const dlg = document.querySelector('dialog')
  const content = dlg.querySelector('article')
  const presets = [
    ['guard', 'spear', 'javelin', 'bow', 'sling', 'axe'],
    ['cart', 'spear', 'cart', 'sling', 'javelin', 'guard'],
    ['guard', 'guard', 'spear', 'bow', 'bow', 'bow'],
  ]
  const ranks = [presets[0].slice(), presets[1].slice()]
  const labels = [chapter.blue || '以色列', chapter.army]
  const options = Object.keys(projects)
    .filter((k) => troop[k] && !['carrier', 'scout'].includes(k))
    .map((k) => '<option value="' + k + '">' + troop[k].name + '</option>')
    .join('')
  content.innerHTML =
    '<small>自由遭遇战　｜　' +
    chapter.place +
    '</small><h2>沙盘布阵</h2><p>自己配两军的六支先遣队。无剧情事件及章节时限，双方从本营出发。独占敌旗 8 秒或消灭所有敌军即可获胜。本模式不计入战役卷册。</p>' +
    [side, 1 - side]
      .map(
        (s) =>
          '<div class="lines"><b>' +
          labels[s] +
          (side === s ? ' · 我方' : ' · 电脑') +
          '</b>' +
          ['混编', '车阵', '弓阵']
            .map((name, i) => '<button data-team="' + s + '" data-preset="' + i + '">' + name + '</button>')
            .join('') +
          '<div>' +
          ranks[s]
            .map(
              (k, i) =>
                '<label>' +
                (i < 3 ? '前' : '后') +
                ((i % 3) + 1) +
                '<select data-side="' +
                s +
                '" data-index="' +
                i +
                '">' +
                options +
                '</select></label>',
            )
            .join('') +
          '</div></div>',
      )
      .join('') +
    '<button class="gold" id="deploy">开战</button>'
  const refresh = () => {
    for (const el of content.querySelectorAll('select')) {
      const { side: s, index: i } = el.dataset
      el.value = ranks[s][i]
      el.onchange = () => {
        ranks[s][i] = el.value
      }
    }
  }
  for (const b of content.querySelectorAll('button[data-preset]')) {
    const { team, preset } = b.dataset
    b.onclick = () => {
      ranks[team] = presets[preset].slice()
      refresh()
    }
  }
  refresh()
  content.querySelector('#deploy').onclick = () => {
    dlg.close()
    launch(ranks)
  }
  dlg.showModal()
  dlg.scrollTop = 0
}
