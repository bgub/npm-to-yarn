import convert from 'npm-to-yarn'

const result: string = convert('npm install squirrelly', 'yarn')

// @ts-expect-error the ESM build has no `default` property on the function
convert.default('npm install squirrelly', 'yarn')

export { result }
