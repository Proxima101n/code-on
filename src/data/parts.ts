export interface Part {
  id: string
  number: number
  title: string
  summary: string
  topics: string[]
}

export const parts: Part[] = [
  {
    id: 'part-1',
    number: 1,
    title: 'Getting Started',
    summary: 'Install your tools, run your first program, and get comfortable in the terminal.',
    topics: ['Editor setup', 'Terminal basics', 'Hello, world'],
  },
  {
    id: 'part-2',
    number: 2,
    title: 'Variables & Types',
    summary: 'Name things well and understand the values your program moves around.',
    topics: ['Strings & numbers', 'Booleans', 'Type hints'],
  },
  {
    id: 'part-3',
    number: 3,
    title: 'Control Flow',
    summary: 'Make decisions and repeat work with conditions and loops.',
    topics: ['if / elif / else', 'for loops', 'while loops'],
  },
  {
    id: 'part-4',
    number: 4,
    title: 'Functions',
    summary: 'Break problems into small, testable pieces.',
    topics: ['Parameters', 'Return values', 'Scope'],
  },
  {
    id: 'part-5',
    number: 5,
    title: 'Collections',
    summary: 'Work with lists, dictionaries, and sets - the heart of everyday Python.',
    topics: ['Lists', 'Dictionaries', 'Sets'],
  },
  {
    id: 'part-6',
    number: 6,
    title: 'Files & Errors',
    summary: 'Read data, write results, and handle failure gracefully.',
    topics: ['Reading files', 'Exceptions', 'Validation'],
  },
  {
    id: 'part-7',
    number: 7,
    title: 'Modules & Packages',
    summary: 'Organize code across files and bring in outside libraries.',
    topics: ['Imports', 'Project layout', 'pip'],
  },
  {
    id: 'part-8',
    number: 8,
    title: 'Objects & Classes',
    summary: 'Model real concepts with data and behavior.',
    topics: ['Classes', 'Methods', 'Composition'],
  },
  {
    id: 'part-9',
    number: 9,
    title: 'Ship It',
    summary: 'Test, document, and publish something other people can use.',
    topics: ['Testing', 'Docs', 'Deploy'],
  },
]
