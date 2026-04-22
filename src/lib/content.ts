// Basics module
import basicsHelloWorld from '../content/modules/basics/01-hello-world.md?raw'
import basicsVariablesTypes from '../content/modules/basics/02-variables-types.md?raw'
import basicsFunctions from '../content/modules/basics/03-functions.md?raw'
import basicsControlFlow from '../content/modules/basics/04-control-flow.md?raw'

// Ownership module
import ownershipRules from '../content/modules/ownership/01-ownership-rules.md?raw'
import borrowing from '../content/modules/ownership/02-borrowing.md?raw'
import lifetimes from '../content/modules/ownership/03-lifetimes.md?raw'

// Structs module
import structs from '../content/modules/structs/01-structs.md?raw'
import enums from '../content/modules/structs/02-enums.md?raw'
import patternMatching from '../content/modules/structs/03-pattern-matching.md?raw'

// Error handling module
import resultOption from '../content/modules/error-handling/01-result-option.md?raw'
import propagatingErrors from '../content/modules/error-handling/02-propagating-errors.md?raw'

// Traits module
import traits from '../content/modules/traits/01-traits.md?raw'
import generics from '../content/modules/traits/02-generics.md?raw'

// Collections module
import vectors from '../content/modules/collections/01-vectors.md?raw'
import hashmaps from '../content/modules/collections/02-hashmaps.md?raw'
import iterators from '../content/modules/collections/03-iterators.md?raw'

// Concurrency module
import threads from '../content/modules/concurrency/01-threads.md?raw'
import channels from '../content/modules/concurrency/02-channels.md?raw'
import sharedState from '../content/modules/concurrency/03-shared-state.md?raw'

// Testing module
import unitTests from '../content/modules/testing/01-unit-tests.md?raw'
import integrationTests from '../content/modules/testing/02-integration-tests.md?raw'
import testDrivenDev from '../content/modules/testing/03-test-driven-dev.md?raw'

export const lessonContent: Record<string, string> = {
  // Basics
  'hello-world': basicsHelloWorld,
  'variables-types': basicsVariablesTypes,
  'functions': basicsFunctions,
  'control-flow': basicsControlFlow,

  // Ownership
  'ownership-rules': ownershipRules,
  'borrowing': borrowing,
  'lifetimes': lifetimes,

  // Structs & Enums
  'structs': structs,
  'enums': enums,
  'pattern-matching': patternMatching,

  // Error Handling
  'result-option': resultOption,
  'propagating-errors': propagatingErrors,

  // Traits & Generics
  'traits': traits,
  'generics': generics,

  // Collections
  'vectors': vectors,
  'hashmaps': hashmaps,
  'iterators': iterators,

  // Concurrency
  'threads': threads,
  'channels': channels,
  'shared-state': sharedState,

  // Testing
  'unit-tests': unitTests,
  'integration-tests': integrationTests,
  'test-driven-dev': testDrivenDev,
}

export function extractExcerpt(content: string, maxLength = 180): string {
  if (!content) return ''
  const lines = content.split('\n')
    .filter(line => line.trim() && !line.startsWith('#'))
    .slice(0, 3)
  let excerpt = lines.join(' ')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]+`/g, '')
    .replace(/[#*_~[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (excerpt.length > maxLength) {
    excerpt = excerpt.substring(0, maxLength).trim() + '...'
  }
  return excerpt
}
