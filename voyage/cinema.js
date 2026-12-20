import { place } from './cities.js'
import { encodeFilm, films } from './journey.js'
import { fps, projector } from './reel.js'

const clock = (t) => Math.floor(t / 60) + '∶' + String(Math.floor(t % 60)).padStart(2, '0')
const title = (m) => place(m.start) + (m.start === m.end ? ' · 环游归来' : ' → ' + place(m.end))

export function library(show) {
  show(
    'cinema',
    '旅行回忆',
    '<div class="cinema-list">' +
      films()
        .map(
          (m, i) =>
            '<button data-do="watch-' +
            i +
            '">▶　' +
            title(m) +
            '<small>旅客 ' +
            (m.seat + 1) +
            '　·　' +
            m.shots.length +
            ' 张照片　·　' +
            new Date(m.shots.at(-1).taken).toLocaleDateString('zh-CN') +
            '</small></button>',
        )
        .join('') +
      '</div><small>此浏览器保留最近 12 部短片的行程。要长期保留，请导出视频。</small>',
  )
}

export function screen(movie, show, muted, back, autoplay) {
  const plan = projector(movie)
  const url = location.origin + location.pathname + '#memory=' + encodeFilm(movie)
  show(
    'movie',
    '旅行回忆',
    `<div class="cinema">
 <canvas width="1280" height="720" aria-label="地图路线与沿途照片"></canvas>
 <div class="playbar"><button id="play" aria-label="播放或暂停">▶</button><input id="seek" type="range" min="0" step=".05" value="0" max="${plan.duration}" aria-label="回忆视频进度"><span class="elapsed"></span><button id="volume"></button></div>
 <div class="movie-actions"><button data-do="${back}">${back === 'result' ? '本局结果' : back === 'cinema' ? '短片列表' : '开始旅行'}</button><button id="copy-film">复制链接</button><button id="save-film">导出视频</button><button id="send-film">分享</button></div>
 <progress value="0" max="1" hidden></progress>
 <div role="status" class="movie-note"></div><input id="link-film" readonly hidden aria-label="短片链接">
 </div>`,
  )
  const root = document.querySelector('.cinema'),
    q = (s) => root.querySelector(s)
  const canvas = q('canvas'),
    play = q('#play'),
    seek = q('#seek'),
    volume = q('#volume'),
    status = q('.movie-note')
  const save = q('#save-film'),
    send = q('#send-film'),
    progress = q('progress')
  let ctx,
    source,
    anim,
    time = 0,
    playing = false,
    revision = 0,
    closed = false,
    job,
    file,
    objectURL
  const info =
    title(movie) + '　·　' + movie.shots.length + ' 张留影　·　链接可直接播放，不含昵称和房间号'
  const note = (text) => {
    status.textContent = text
  }
  const update = () => {
    seek.value = time
    q('.elapsed').textContent = clock(time) + ' / ' + clock(plan.duration)
    play.textContent = playing ? 'Ⅱ' : '▶'
    volume.textContent = muted ? '开声' : '静音'
  }
  function clear() {
    revision++
    cancelAnimationFrame(anim)
    source?.stop()
    source = null
  }
  function pause() {
    clear()
    playing = false
    update()
  }
  function unlock() {
    if (!window.AudioContext) {
      muted = true
      return
    }
    ctx ??= new AudioContext()
    ctx.resume().catch(() => {})
  }
  async function cue() {
    clear()
    update()
    const version = revision
    const i = plan.scenes.findLastIndex((s) => s.start <= time)
    const s = plan.scenes[i]
    const offset = time - s.start
    try {
      const layer = await plan.scene(i)
      if (version !== revision) return
      plan.draw(canvas, layer, !playing && offset === 0 ? 0.2 : offset)
      if (!playing) return
      if (!muted) {
        try {
          const buffer = await plan.music(layer)
          if (version !== revision) return
          source = ctx.createBufferSource()
          source.buffer = buffer
          source.connect(ctx.destination)
          source.start(0, offset)
        } catch {
          if (version !== revision) return
          muted = true
          note('配乐加载失败，点开声重试。')
        }
      }
      const now = () => (source ? ctx.currentTime : performance.now() / 1000)
      const start = now() - offset
      let last = -1
      function tick() {
        if (version !== revision) return
        const t = Math.max(0, now() - start)
        if (t >= s.duration) {
          if (i + 1 === plan.scenes.length) {
            time = 0
            pause()
            cue()
          } else {
            time = plan.scenes[i + 1].start
            cue()
          }
          return
        }
        time = s.start + t
        const f = Math.floor(t * fps)
        if (f !== last) {
          last = f
          plan.draw(canvas, layer, t)
          update()
        }
        anim = requestAnimationFrame(tick)
      }
      tick()
      if (i + 1 < plan.scenes.length)
        plan
          .scene(i + 1)
          .then((l) => {
            if (!muted && !closed) return plan.music(l)
          })
          .catch(() => {})
    } catch {
      if (version !== revision) return
      pause()
      note('无法加载画面，请联网后点播放重试。')
    }
  }
  play.onclick = () => {
    if (playing) return pause()
    if (time >= plan.duration) time = 0
    if (!muted) unlock()
    playing = true
    cue()
  }
  volume.onclick = () => {
    muted = !muted
    if (!muted) unlock()
    cue()
  }
  seek.oninput = () => {
    time = Math.min(plan.duration - 0.05, +seek.value)
    cue()
  }
  const hidden = () => {
    if (document.hidden && playing) pause()
  }
  document.addEventListener('visibilitychange', hidden)
  q('#copy-film').onclick = async () => {
    try {
      await navigator.clipboard.writeText(url)
      note('链接已复制，朋友打开就能播放。')
    } catch {
      const input = q('#link-film')
      input.hidden = false
      input.value = url
      input.select()
      note('请复制下面的短片链接。')
    }
  }
  function shareable() {
    return !!file && navigator.canShare?.({ files: [file] })
  }
  send.hidden = !navigator.share
  send.onclick = async () => {
    pause()
    const payload = shareable() ? { files: [file] } : { url }
    try {
      await navigator.share({ title: '环球旅行家 · ' + title(movie), ...payload })
    } catch (e) {
      if (e.name !== 'AbortError') note('此设备无法直接分享，请复制链接或保存视频。')
    }
  }
  save.onclick = async () => {
    if (job) {
      job.abort()
      return
    }
    if (file) {
      const link = document.createElement('a')
      link.href = objectURL
      link.download = file.name
      link.click()
      return
    }
    pause()
    job = new AbortController()
    progress.hidden = false
    progress.value = 0
    save.textContent = '取消导出'
    play.disabled = seek.disabled = volume.disabled = send.disabled = true
    note('正在本机制作带配乐的短片，请保持页面打开。')
    try {
      const { render } = await import('./encoder.js')
      const result = await render(plan, canvas, fps, job.signal, (f) => {
        progress.value = f
        note('正在制作视频　' + Math.floor(f * 100) + '%')
      })
      if (closed || job.signal.aborted) return
      file = result
      objectURL = URL.createObjectURL(file)
      note(
        '已生成 ' +
          file.type.split('/')[1].toUpperCase() +
          '　·　' +
          (file.size / 1048576).toFixed(1) +
          ' MB，点保存视频即可下载。',
      )
      if (shareable()) send.textContent = '分享视频'
    } catch (e) {
      note(
        job.signal.aborted
          ? '已取消导出。'
          : e.message.startsWith('此浏览器')
            ? e.message
            : '无法导出，请检查网络或复制链接分享。',
      )
    } finally {
      job = null
      if (!closed) {
        progress.hidden = true
        save.textContent = file ? '保存视频' : '导出视频'
        play.disabled = seek.disabled = volume.disabled = send.disabled = false
        cue()
      }
    }
  }
  note(info)
  if (autoplay) play.click()
  else cue()
  return () => {
    closed = true
    clear()
    job?.abort()
    document.removeEventListener('visibilitychange', hidden)
    if (objectURL) URL.revokeObjectURL(objectURL)
    ctx?.close().catch(() => {})
  }
}
