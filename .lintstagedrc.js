const lintStagedConfig = {
  '*.@(jsx|ts|tsx)': ['npm run format', 'npm run lint'],
};

module.exports = lintStagedConfig;
