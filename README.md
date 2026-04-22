# letsgorust

An interactive Rust tutorial site with coding challenges validated by Rust's built-in test framework.

## Overview

**Let's Go Rust** teaches Rust through:
- **Structured lessons** covering basics, ownership, structs, error handling, traits, collections, concurrency, and testing
- **Interactive playground** with Monaco editor (VS Code editor in the browser), powered by `rustc`
- **Test-driven challenges** using Rust's `#[test]` framework — your code must pass `assert_eq!` assertions to complete a challenge
- **Progress tracking** with points and completion status

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + Vite + TypeScript + Tailwind CSS |
| Editor | Monaco Editor (`@monaco-editor/react`) |
| Backend | Node.js + Express + `tsx` |
| Compiler | `rustc` (edition 2021) |
| Test runner | `rustc --test` + Rust built-in test harness |

## Getting Started

### Prerequisites

- Node.js 18+
- Rust (install from [rustup.rs](https://rustup.rs))

### Development

```bash
# Install dependencies
npm install

# Start both the frontend and backend compiler server
npm run start

# Or run them separately:
npm run dev      # Frontend on http://localhost:5173
npm run server   # Compiler server on http://localhost:3001
```

### Production Build

```bash
npm run build
# Serves from dist/
```

## Project Structure

```
letsgorust/
├── server/
│   └── compile.ts        # Express server: runs rustc and cargo test
├── src/
│   ├── App.tsx
│   ├── lib/
│   │   ├── rustCompiler.ts  # API client for the compiler server
│   │   ├── challenges.ts    # Challenge definitions with #[test] assertions
│   │   ├── content.ts       # Lesson content index
│   │   └── progress.tsx     # Progress tracking context
│   ├── components/
│   │   ├── CodePlayground.tsx  # Monaco editor + run/test runner
│   │   ├── ChallengeCard.tsx
│   │   ├── Layout.tsx
│   │   └── LessonView.tsx
│   ├── pages/
│   │   ├── Landing.tsx
│   │   └── Home.tsx
│   └── content/
│       └── modules/
│           ├── basics/
│           ├── ownership/
│           ├── structs/
│           ├── error-handling/
│           ├── traits/
│           ├── collections/
│           ├── concurrency/
│           └── testing/
└── package.json
```

## How Challenge Validation Works

Challenges use Rust's built-in test framework:

1. User writes their implementation in the Monaco editor
2. The frontend appends `#[cfg(test)]` test blocks (or they're pre-included in the starter code)
3. The backend compiles the code with `rustc --test --edition 2021`
4. The test binary is executed
5. If all `#[test]` functions pass their `assert_eq!` / `assert!` assertions → challenge complete!

Example challenge:

```rust
fn add(a: i32, b: i32) -> i32 {
    // Your implementation here
    a + b
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_add() {
        assert_eq!(add(2, 3), 5);
    }

    #[test]
    fn test_add_negative() {
        assert_eq!(add(-1, 1), 0);
    }
}
```

## Curriculum

1. **Rust Basics** - Hello World, Variables & Types, Functions, Control Flow
2. **Ownership** - Ownership Rules, Borrowing & References, Lifetimes
3. **Structs & Enums** - Structs, Enums, Pattern Matching
4. **Error Handling** - Result & Option, Propagating Errors
5. **Traits & Generics** - Traits, Generics
6. **Collections** - Vectors, HashMaps, Iterators
7. **Concurrency** - Threads, Channels, Shared State
8. **Testing in Rust** - Unit Tests, Integration Tests, Test-Driven Development
