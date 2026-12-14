// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    // Optional props stay undefined on purpose (e.g. no min/max means no reference range)
    'vue/require-default-prop': 'off',
  },
})
