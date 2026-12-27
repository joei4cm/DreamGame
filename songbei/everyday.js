import { lineText, shopIntro } from './premises.js'
export function shopGreeting(b) {
  return shopIntro(b) ?? 'welcome' + (bank[shared.get(b.line)]?.[0] ?? 1)
}
import bank from './daily.json' with { type: 'json' }

// Residents with the same job can have different voices. Resolve their
// personal take before consulting the index of shared memories.
const shared = new Map()
for (const [key, [, line]] of Object.entries(bank)) {
  if (!key.startsWith('street') && !/^(warm|parcel|wait|help)/.test(key)) shared.set(line, key)
}
export function roomVoice(b, text) {
  const take = shopGreeting(b)
  if (text.includes(lineText(take))) return take
  const id = shared.get(b.line)
  const voice = bank[id]?.[0] ?? 1
  if (text.includes(b.line)) return id
  if (text.includes('有捎给我的东西')) return 'parcel' + voice
  if (text.includes('外边冷，进来暖和暖和。')) return 'warm' + voice
  return b.hint && text.includes(b.hint) ? shared.get(b.hint) : null
}
export function dailyVoice(words, id) {
  const resident = bank['street' + id]
  if (resident && words.includes(resident[1])) return 'street' + id
  for (const [text, key] of shared) if (words.includes(text)) return key
  if (resident) {
    for (const tag of ['help', 'wait'])
      if (words.includes(bank[tag + resident[0]][1])) return tag + resident[0]
  }
  return null
}
