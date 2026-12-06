import convert = require('npm-to-yarn')

const result: string = convert('npm install squirrelly', 'yarn')

// @ts-expect-error the UMD build sets `module.exports` to the function itself
convert.default('npm install squirrelly', 'yarn')

export { result }
