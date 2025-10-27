module.exports = {
  root: true,
  env: {
    es6: true,
    node: true,
    browser: true,
  },
  plugins: ['prettier'],
  extends: ['plugin:vue/essential', 'eslint:recommended', 'prettier'],
  parserOptions: {
    parser: '@babel/eslint-parser',
  },
  rules: {
    'prettier/prettier': 'error',
    // 'max-len': ['error', 120, { ignorePattern: 'd="([\\s\\S]*?)"' }],
    // max-len необходимо пофиксить в нескольких файлах
    // но для начала стоит определиться, какой вариант стоит приянть
    'max-len': 'off',
    // Нижние 2 правила нужно не отключать, а правильно настроить
    // Так же необходимо изменить файлы в проекте которые не пропускают данные правила
    'import/no-extraneous-dependencies': 'off',
    'no-param-reassign': 'off',
  },
};
