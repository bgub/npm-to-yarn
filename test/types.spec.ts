import * as path from 'path'
import * as ts from 'typescript'

// Type-checks test/types/* against the built package (via its "exports"),
// so `npm run build` has to run first.
describe('type declarations', () => {
  it('match the runtime exports under NodeNext', () => {
    const program = ts.createProgram(
      [path.join(__dirname, 'types/esm.mts'), path.join(__dirname, 'types/cjs.cts')],
      {
        module: ts.ModuleKind.NodeNext,
        moduleResolution: ts.ModuleResolutionKind.NodeNext,
        strict: true,
        noEmit: true,
        types: []
      }
    )
    const errors = ts.getPreEmitDiagnostics(program).map((d) => {
      const file = d.file ? path.basename(d.file.fileName) : ''
      return `${file}: ${ts.flattenDiagnosticMessageText(d.messageText, '\n')}`
    })
    expect(errors).toEqual([])
  })
})
