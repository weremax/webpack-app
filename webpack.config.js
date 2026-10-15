const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  entry: './src/index.js', // The entry point of your application
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true, // Cleans the dist folder before each build
  },
  mode: 'development', 
  devServer: {
    port: 3000,
    open: true, // Opens the browser automatically
    hot: true,  // Enables Hot Module Replacement
    historyApiFallback: true, // Useful for React Router
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // Matches .js and .jsx files
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.css$/, // Matches .css files
        use: ['style-loader', 'css-loader'], // Order matters: right to left
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i, // Matches images
        type: 'asset/resource',
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'], // Allows importing files without specifying extensions
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html', // Injects bundle.js into this template
    }),
  ],
};