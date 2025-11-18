const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Web platform fix
config.resolver.platforms = ['ios', 'android', 'web', 'native'];
config.resolver.alias = {
  '@': './src',
};

// Performance optimizations
config.maxWorkers = 1;
config.resetCache = true;

module.exports = config;