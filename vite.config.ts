import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { transform } from 'lightningcss';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

function legacyAndroidColorCompat(): Plugin {
  const gradientPositionRe =
    /(--tw-gradient-position\s*:\s*[^;{}]*?)\s+in\s+(?:oklab|oklch|lab|lch|srgb(?:-linear)?|display-p3|a98-rgb|prophoto-rgb|rec2020|hsl|hwb)\b/gi;
  const gradientFnRe =
    /((?:linear|radial|conic)-gradient\s*\(\s*[^(),;{}]*?)\s+in\s+(?:oklab|oklch|lab|lch|srgb(?:-linear)?|display-p3|a98-rgb|prophoto-rgb|rec2020|hsl|hwb)\b/gi;

  const downlevelCss = (filename: string, rawCss: string): string => {
    const legacyGradients = rawCss
      .replace(gradientPositionRe, '$1')
      .replace(gradientFnRe, '$1');
    const result = transform({
      filename,
      code: Buffer.from(legacyGradients),
      minify: true,
      targets: {
        chrome: 80 << 16,
        android: 80 << 16,
        safari: 13 << 16,
      },
    });
    return result.code.toString();
  };

  return {
    name: 'legacy-android-color-compat',
    apply: 'build',
    generateBundle(_options, bundle) {
      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'asset' && fileName.endsWith('.css')) {
          const raw =
            typeof chunk.source === 'string'
              ? chunk.source
              : Buffer.from(chunk.source).toString('utf8');
          chunk.source = downlevelCss(fileName, raw);
        }
      }
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), legacyAndroidColorCompat()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
