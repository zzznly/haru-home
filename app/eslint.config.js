// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    // 서버 스펙에서 생성한 파일은 검사하지 않는다.
    ignores: ['dist/*', 'src/core/api/schema.d.ts'],
  },
]);
