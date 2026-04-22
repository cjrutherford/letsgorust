import express from 'express'
import cors from 'cors'
import { exec } from 'child_process'
import { tmpdir } from 'os'
import { join } from 'path'
import { writeFile, unlink, mkdir, rm } from 'fs/promises'
import { createHash } from 'crypto'

const app = express()
app.use(cors())
app.use(express.json({ limit: '10mb' }))

interface CompileRequest {
  code: string
  mode?: 'run' | 'test'
}

interface CompileResponse {
  output: string
  errors: string[]
  success: boolean
  testsPassed?: boolean
}

async function runRustCode(code: string): Promise<CompileResponse> {
  const hash = createHash('sha256').update(code).digest('hex').slice(0, 8)
  const tmpDir = join(tmpdir(), `rust_run_${hash}`)
  const srcFile = join(tmpDir, 'main.rs')
  const outFile = join(tmpDir, 'main')

  try {
    await mkdir(tmpDir, { recursive: true })
    await writeFile(srcFile, code, 'utf-8')

    return new Promise((resolve) => {
      exec(
        `rustc --edition 2021 -o ${outFile} ${srcFile}`,
        { timeout: 30000, maxBuffer: 1024 * 1024 },
        (compileErr, _stdout, compileStderr) => {
          if (compileErr) {
            const errors = compileStderr
              .split('\n')
              .filter(line => line.trim())
              .map(line => line.replace(srcFile, 'main.rs'))

            rm(tmpDir, { recursive: true, force: true }).catch(() => {})
            resolve({ output: '', errors, success: false })
            return
          }

          exec(
            outFile,
            { timeout: 10000, maxBuffer: 1024 * 1024 },
            (runErr, stdout, runStderr) => {
              rm(tmpDir, { recursive: true, force: true }).catch(() => {})

              if (runErr && runErr.killed) {
                resolve({
                  output: '',
                  errors: ['Execution timed out. Your code took too long to run.'],
                  success: false,
                })
                return
              }

              if (runErr && !stdout) {
                resolve({
                  output: '',
                  errors: [runStderr || runErr.message],
                  success: false,
                })
                return
              }

              resolve({ output: stdout, errors: [], success: true })
            }
          )
        }
      )
    })
  } catch (err) {
    await rm(tmpDir, { recursive: true, force: true }).catch(() => {})
    return {
      output: '',
      errors: [`Failed to write code: ${err instanceof Error ? err.message : 'Unknown error'}`],
      success: false,
    }
  }
}

async function runRustTests(code: string): Promise<CompileResponse> {
  const hash = createHash('sha256').update(code).digest('hex').slice(0, 8)
  const tmpDir = join(tmpdir(), `rust_test_${hash}`)
  const srcFile = join(tmpDir, 'main.rs')
  const outFile = join(tmpDir, 'test_bin')

  try {
    await mkdir(tmpDir, { recursive: true })
    await writeFile(srcFile, code, 'utf-8')

    return new Promise((resolve) => {
      exec(
        `rustc --edition 2021 --test -o ${outFile} ${srcFile}`,
        { timeout: 30000, maxBuffer: 1024 * 1024 },
        (compileErr, _stdout, compileStderr) => {
          if (compileErr) {
            const errors = compileStderr
              .split('\n')
              .filter(line => line.trim())
              .map(line => line.replace(srcFile, 'main.rs'))

            rm(tmpDir, { recursive: true, force: true }).catch(() => {})
            resolve({ output: '', errors, success: false, testsPassed: false })
            return
          }

          exec(
            outFile,
            { timeout: 15000, maxBuffer: 1024 * 1024 },
            (runErr, stdout, runStderr) => {
              rm(tmpDir, { recursive: true, force: true }).catch(() => {})

              if (runErr && runErr.killed) {
                resolve({
                  output: '',
                  errors: ['Test execution timed out.'],
                  success: false,
                  testsPassed: false,
                })
                return
              }

              const combinedOutput = stdout + (runStderr ? '\n' + runStderr : '')
              const testsPassed = !runErr

              resolve({
                output: combinedOutput,
                errors: runErr ? [runStderr || runErr.message] : [],
                success: testsPassed,
                testsPassed,
              })
            }
          )
        }
      )
    })
  } catch (err) {
    await rm(tmpDir, { recursive: true, force: true }).catch(() => {})
    return {
      output: '',
      errors: [`Failed to write code: ${err instanceof Error ? err.message : 'Unknown error'}`],
      success: false,
      testsPassed: false,
    }
  }
}

app.post('/api/compile', async (req, res) => {
  const { code, mode = 'run' } = req.body as CompileRequest

  if (!code) {
    res.status(400).json({ error: 'No code provided' })
    return
  }

  const result = mode === 'test' ? await runRustTests(code) : await runRustCode(code)
  res.json(result)
})

app.get('/health', (_, res) => {
  res.json({ status: 'ok', language: 'rust' })
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Rust compiler server running on http://localhost:${PORT}`)
})
