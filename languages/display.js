// Drawing and measuring must use the same string. Node-only rule tests keep the source text.
export const localized = (text) => globalThis.dreamLanguage?.t(text) ?? text
export const withNames = (receive) => (state) => {
  globalThis.dreamLanguage?.protect(state?.seats)
  return receive(state)
}
