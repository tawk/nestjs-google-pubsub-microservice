// .lintstagedrc.mjs — .mjs forces ESM parsing without "type": "module"
export default {
  '*.{ts,js,mjs}': ['eslint --fix', 'prettier --write'],
  '*.json': ['prettier --write'],
};
