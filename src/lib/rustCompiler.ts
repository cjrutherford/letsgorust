export interface CompileResult {
  output: string
  errors: string[]
  success: boolean
  testsPassed?: boolean
}

const API_URL = import.meta.env.DEV ? 'http://localhost:3001' : '/api'

export async function compileRust(code: string, mode: 'run' | 'test' = 'run'): Promise<CompileResult> {
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 45000)

    const response = await fetch(`${API_URL}/api/compile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, mode }),
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      return { output: '', errors: [`Server error: ${response.status}`], success: false }
    }

    const data = await response.json()

    if (data.errors && data.errors.length > 0) {
      return { output: '', errors: data.errors, success: false, testsPassed: false }
    }

    return {
      output: data.output || '',
      errors: [],
      success: true,
      testsPassed: data.testsPassed,
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'

    if (message.includes('abort')) {
      return {
        output: '',
        errors: ['Request timed out. Make sure the Rust compiler server is running.'],
        success: false,
      }
    }

    return {
      output: '',
      errors: [`Failed to compile: ${message}. Is the Rust compiler server running?`],
      success: false,
    }
  }
}
