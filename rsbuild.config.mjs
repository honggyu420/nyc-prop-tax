import { defineConfig, loadEnv } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

const { publicVars } = loadEnv({ prefixes: ['REACT_APP_'] });
const assetPrefix = process.env.PUBLIC_URL || '/nyc-prop-tax/';

export default defineConfig({
  plugins: [pluginReact()],
  html: { template: './index.html' },
  source: {
    define: { ...publicVars, 'process.env.PUBLIC_URL': JSON.stringify(assetPrefix) },
  },
  output: { assetPrefix, distPath: { root: 'build' } },
});
