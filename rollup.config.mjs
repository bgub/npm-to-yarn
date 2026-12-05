import typescript from '@rollup/plugin-typescript'

// The UMD build sets `module.exports = convert`, while the ESM build has a
// default export, so each "exports" condition needs its own entry types.
const entryTypes = {
  name: 'entry-types',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'types/index.d.cts',
      source: "import convert from './index.js'\nexport = convert\n"
    })
    this.emitFile({
      type: 'asset',
      fileName: 'types/index.d.mts',
      source: "import convert from './index.cjs'\nexport default convert\n"
    })
  }
}

export default [
  {
    input: 'src/index.ts', // todo: use rollup-plugin-replace
    output: [
      {
        file: 'dist/npm-to-yarn.mjs',
        format: 'es',
        name: 'n2y',
        sourcemap: true
      },
      {
        file: 'dist/npm-to-yarn.umd.js',
        format: 'umd',
        name: 'n2y',
        sourcemap: true
      }
    ],
    plugins: [
      typescript({
        tsconfig: './tsconfig.json',
        compilerOptions: {
          declarationDir: './types',
          sourceMap: true,
          inlineSources: true
        }
      }),
      entryTypes
    ],
    // Indicate here external modules you don't wanna include in your bundle (i.e.: 'lodash')
    external: [],
    watch: {
      include: 'src/**'
    }
  }
]
