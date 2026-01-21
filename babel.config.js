module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.js', '.json', '.ts', '.tsx'], // Added .ts and .tsx extensions
        alias: {
          '@': './src',
        },
      },
    ],
  ],
};
