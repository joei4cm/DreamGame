// A display-only phrasebook. Never serialize translated text in place of game state.
export function phrasebook(rows) {
  const languages = ['zh', 'en', 'ja', 'pt', 'es']
  const punctuation = {
    '，': ', ',
    '。': '. ',
    '、': ', ',
    '！': '! ',
    '？': '? ',
    '：': ': ',
    '；': '; ',
    '（': ' (',
    '）': ') ',
    '「': '“',
    '」': '”',
    '《': '“',
    '》': '”',
    '　': ' ',
  }
  const han = /[\u3400-\u9fff]/
  const patterns = [],
    words = new Map(),
    cache = new Map()
  let names = [],
    lang = 0
  function add(row) {
    const key = row[0]
    if (key.includes('{0}')) {
      const regex = key
        .split(/(\{\d+\})/)
        .map((s) =>
          /^\{\d+\}$/.test(s)
            ? '(\\d+)'
            : s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s*'),
        )
        .join('')
      patterns.push({ row, re: new RegExp(regex, 'y') })
    } else {
      if (!words.has(key[0])) words.set(key[0], [])
      words.get(key[0]).push(row)
    }
  }
  rows.forEach(add)
  for (const entries of words.values()) entries.sort((a, b) => b[0].length - a[0].length)
  const byLength = (a, b) => b.length - a.length
  function t(source) {
    if (!lang || typeof source !== 'string' || !han.test(source)) return source
    if (cache.has(source)) return cache.get(source)
    const west = lang !== 2
    let result = '',
      prior = false
    for (let i = 0; i < source.length; ) {
      const ch = source[i]
      let replacement,
        span = 1
      const protectedName = names.find((n) => source.startsWith(n, i))
      if (protectedName) {
        replacement = protectedName
        span = protectedName.length
      } else {
        const row = words.get(ch)?.find((r) => source.startsWith(r[0], i))
        if (row) {
          span = row[0].length
          replacement = row[lang]
        }
        for (const p of patterns) {
          if (p.row[0][0] !== ch && p.row[0][0] !== '{') continue
          p.re.lastIndex = i
          const match = p.re.exec(source)
          if (match && match[0].length > span) {
            span = match[0].length
            replacement = p.row[lang].replace(/\{(\d+)\}/g, (_, k) => match[Number(k) + 1])
          }
        }
      }
      const translated = replacement != null
      const part = replacement ?? (west ? punctuation[ch] : undefined) ?? ch
      if (
        west &&
        (prior || translated) &&
        /[\p{L}\p{N}”.!?:)]$/u.test(result) &&
        /^[\p{L}\p{N}“¿¡«]/u.test(part)
      )
        result += ' '
      result += part
      prior = translated
      i += span
    }
    if (west)
      result = result
        .replace(/ +([,.:!?;)])/g, '$1')
        .replace(/ {2,}/g, ' ')
        .replace(/ +$/, '')
    if (cache.size > 3000) cache.clear()
    cache.set(source, result)
    return result
  }
  function select(code) {
    lang = Math.max(0, languages.indexOf(code))
    cache.clear()
  }
  function protect(seats) {
    if (!Array.isArray(seats)) return
    const next = seats
      .filter(
        (s) =>
          s &&
          !s.ai &&
          typeof s.name === 'string' &&
          han.test(s.name) &&
          !/^(玩家|海商|旅人|领主|牌友|旅行家|店主|领队)\s*\d+$/.test(s.name),
      )
      .map((s) => s.name)
      .filter(Boolean)
      .sort(byLength)
    if (JSON.stringify(next) !== JSON.stringify(names)) {
      names = next
      cache.clear()
    }
  }
  return { select, protect, t, languages }
}
