export type Category = 'cs' | 'ece' | 'math' | 'ethics' | 'elective' | 'minor'

export type Course = {
  id: string
  code: string
  title: string
  credits: number
  category: Category
  note?: string
}

export type Term = {
  id: string
  number: number
  label: string
  courses: Course[]
}

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'cs', label: 'CS core' },
  { id: 'ece', label: 'ECE' },
  { id: 'math', label: 'Math / Stat' },
  { id: 'ethics', label: 'Ethics' },
  { id: 'elective', label: 'CS elective' },
  { id: 'minor', label: 'Minor / remaining' },
]

export const TERMS: Term[] = [
  {
    id: 'term-1',
    number: 1,
    label: 'Term 1',
    courses: [
      {
        id: 't1-ece-238l',
        code: 'ECE 238L',
        title: 'Computer Logic Design',
        credits: 4,
        category: 'ece',
      },
      {
        id: 't1-cs-361l',
        code: 'CS 361L',
        title: 'Data Structures and Algorithms',
        credits: 3,
        category: 'cs',
      },
      {
        id: 't1-math-314',
        code: 'MATH 314',
        title: 'Linear Algebra with Applications',
        credits: 3,
        category: 'math',
      },
      {
        id: 't1-stat-345',
        code: 'STAT 345',
        title: 'Mathematical Statistics and Probability',
        credits: 3,
        category: 'math',
      },
      {
        id: 't1-csci-2293',
        code: 'CSCI 2293',
        title: 'Social and Ethical Issues in Computing',
        credits: 1,
        category: 'ethics',
      },
      {
        id: 't1-minor',
        code: 'MINOR',
        title: 'Minor course',
        credits: 3,
        category: 'minor',
      },
    ],
  },
  {
    id: 'term-2',
    number: 2,
    label: 'Term 2',
    courses: [
      {
        id: 't2-cs-341l',
        code: 'CS 341L',
        title: 'Computer Architecture and Organization',
        credits: 3,
        category: 'cs',
      },
      {
        id: 't2-cs-351l',
        code: 'CS 351L',
        title: 'Design of Large Programs',
        credits: 4,
        category: 'cs',
      },
      {
        id: 't2-cs-357l',
        code: 'CS 357L',
        title: 'Declarative Programming',
        credits: 3,
        category: 'cs',
      },
      {
        id: 't2-cs-362',
        code: 'CS 362',
        title: 'Data Structures and Algorithms II',
        credits: 3,
        category: 'cs',
      },
      {
        id: 't2-minor',
        code: 'MINOR',
        title: 'Minor course',
        credits: 3,
        category: 'minor',
      },
    ],
  },
  {
    id: 'term-3',
    number: 3,
    label: 'Term 3',
    courses: [
      {
        id: 't3-cs-375',
        code: 'CS 375',
        title: 'Introduction to Numerical Computing',
        credits: 3,
        category: 'cs',
      },
      {
        id: 't3-cs-481',
        code: 'CS 481',
        title: 'Computer Operating Systems',
        credits: 3,
        category: 'cs',
      },
      {
        id: 't3-elec-1',
        code: 'CS ELEC',
        title: 'Approved CS technical elective',
        credits: 3,
        category: 'elective',
        note: 'Department-approved technical elective',
      },
      {
        id: 't3-minor-a',
        code: 'MINOR',
        title: 'Minor or remaining degree course',
        credits: 3,
        category: 'minor',
      },
      {
        id: 't3-minor-b',
        code: 'MINOR',
        title: 'Minor or remaining degree course',
        credits: 3,
        category: 'minor',
      },
    ],
  },
  {
    id: 'term-4',
    number: 4,
    label: 'Term 4',
    courses: [
      {
        id: 't4-cs-460',
        code: 'CS 460',
        title: 'Software Engineering',
        credits: 3,
        category: 'cs',
      },
      {
        id: 't4-elec-1',
        code: 'CS ELEC',
        title: 'Approved CS technical elective',
        credits: 3,
        category: 'elective',
        note: 'Department-approved technical elective',
      },
      {
        id: 't4-elec-2',
        code: 'CS ELEC',
        title: 'Approved CS technical elective',
        credits: 3,
        category: 'elective',
        note: 'Department-approved technical elective',
      },
      {
        id: 't4-minor-a',
        code: 'MINOR',
        title: 'Minor or remaining degree course',
        credits: 3,
        category: 'minor',
      },
      {
        id: 't4-minor-b',
        code: 'MINOR',
        title: 'Minor or remaining degree course',
        credits: 3,
        category: 'minor',
      },
    ],
  },
]

export function termCredits(term: Term): number {
  return term.courses.reduce((sum, course) => sum + course.credits, 0)
}

export function allCourses(): Course[] {
  return TERMS.flatMap((term) => term.courses)
}
