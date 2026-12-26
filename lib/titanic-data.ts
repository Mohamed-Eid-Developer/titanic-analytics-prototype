export type Passenger = {
  id: number
  survived: 0 | 1
  pclass: 1 | 2 | 3
  sex: 'female' | 'male'
  age: number
  sibSp: number
  parch: number
  fare: number
  embarked: 'S' | 'C' | 'Q'
  name: string
  familySize: number
}

// A compact, hand-curated demonstration slice. It is not the complete Kaggle dataset.
const baseRows: Omit<Passenger, 'familySize'>[] = [
  { id: 1, name: 'Braund, Mr. Owen Harris', survived: 0, pclass: 3, sex: 'male', age: 22, sibSp: 1, parch: 0, fare: 7.25, embarked: 'S' },
  { id: 2, name: 'Cumings, Mrs. John Bradley', survived: 1, pclass: 1, sex: 'female', age: 38, sibSp: 1, parch: 0, fare: 71.28, embarked: 'C' },
  { id: 3, name: 'Heikkinen, Miss. Laina', survived: 1, pclass: 3, sex: 'female', age: 26, sibSp: 0, parch: 0, fare: 7.93, embarked: 'S' },
  { id: 4, name: 'Futrelle, Mrs. Jacques Heath', survived: 1, pclass: 1, sex: 'female', age: 35, sibSp: 1, parch: 0, fare: 53.10, embarked: 'S' },
  { id: 5, name: 'Allen, Mr. William Henry', survived: 0, pclass: 3, sex: 'male', age: 35, sibSp: 0, parch: 0, fare: 8.05, embarked: 'S' },
  { id: 6, name: 'Moran, Mr. James', survived: 0, pclass: 3, sex: 'male', age: 28, sibSp: 0, parch: 0, fare: 8.46, embarked: 'Q' },
  { id: 7, name: 'McCarthy, Mr. Timothy J', survived: 0, pclass: 1, sex: 'male', age: 54, sibSp: 0, parch: 0, fare: 51.86, embarked: 'S' },
  { id: 8, name: 'Palsson, Master. Gosta Leonard', survived: 0, pclass: 3, sex: 'male', age: 2, sibSp: 3, parch: 1, fare: 21.08, embarked: 'S' },
  { id: 9, name: 'Johnson, Mrs. Oscar W', survived: 1, pclass: 3, sex: 'female', age: 27, sibSp: 0, parch: 2, fare: 11.13, embarked: 'S' },
  { id: 10, name: 'Nasser, Mrs. Nicholas', survived: 1, pclass: 2, sex: 'female', age: 14, sibSp: 1, parch: 0, fare: 30.07, embarked: 'C' },
  { id: 11, name: 'Sandstrom, Miss. Marguerite', survived: 1, pclass: 3, sex: 'female', age: 4, sibSp: 1, parch: 1, fare: 16.70, embarked: 'S' },
  { id: 12, name: 'Bonnell, Miss. Elizabeth', survived: 1, pclass: 1, sex: 'female', age: 58, sibSp: 0, parch: 0, fare: 26.55, embarked: 'S' },
  { id: 13, name: 'Harris, Mr. Henry B', survived: 0, pclass: 3, sex: 'male', age: 20, sibSp: 0, parch: 0, fare: 8.05, embarked: 'S' },
  { id: 14, name: 'Asplund, Mrs. Carl Oscar', survived: 1, pclass: 2, sex: 'female', age: 38, sibSp: 1, parch: 5, fare: 31.39, embarked: 'S' },
  { id: 15, name: 'Sage, Master. Thomas Henry', survived: 0, pclass: 3, sex: 'male', age: 8, sibSp: 8, parch: 2, fare: 69.55, embarked: 'S' },
  { id: 16, name: 'Greenfield, Mr. William Bertram', survived: 1, pclass: 2, sex: 'male', age: 23, sibSp: 0, parch: 0, fare: 13.00, embarked: 'C' },
  { id: 17, name: 'Baxter, Mrs. James', survived: 1, pclass: 1, sex: 'female', age: 50, sibSp: 0, parch: 1, fare: 247.52, embarked: 'C' },
  { id: 18, name: 'Coutts, Mr. William', survived: 0, pclass: 3, sex: 'male', age: 21, sibSp: 0, parch: 0, fare: 8.05, embarked: 'S' },
  { id: 19, name: 'Daly, Mr. Peter Denis', survived: 0, pclass: 3, sex: 'male', age: 19, sibSp: 0, parch: 0, fare: 7.73, embarked: 'Q' },
  { id: 20, name: 'Beesley, Mr. Lawrence', survived: 1, pclass: 2, sex: 'male', age: 34, sibSp: 0, parch: 0, fare: 13.00, embarked: 'S' },
  { id: 21, name: 'Hays, Mrs. Charles', survived: 1, pclass: 1, sex: 'female', age: 52, sibSp: 1, parch: 1, fare: 93.50, embarked: 'S' },
  { id: 22, name: 'Rice, Master. Eugene', survived: 0, pclass: 3, sex: 'male', age: 4, sibSp: 4, parch: 1, fare: 29.13, embarked: 'Q' },
  { id: 23, name: 'Mellinger, Miss. Madeleine', survived: 1, pclass: 2, sex: 'female', age: 13, sibSp: 0, parch: 1, fare: 19.50, embarked: 'S' },
  { id: 24, name: 'Hippach, Mrs. Louis', survived: 1, pclass: 1, sex: 'female', age: 44, sibSp: 0, parch: 1, fare: 57.98, embarked: 'C' },
  { id: 25, name: 'Hickman, Mr. Leonard', survived: 0, pclass: 3, sex: 'male', age: 32, sibSp: 2, parch: 0, fare: 21.68, embarked: 'S' },
  { id: 26, name: 'Baclini, Miss. Helene', survived: 1, pclass: 3, sex: 'female', age: 5, sibSp: 2, parch: 1, fare: 19.26, embarked: 'C' },
  { id: 27, name: 'Widener, Mr. Harry', survived: 0, pclass: 1, sex: 'male', age: 27, sibSp: 0, parch: 0, fare: 25.93, embarked: 'S' },
  { id: 28, name: 'Graham, Miss. Margaret', survived: 1, pclass: 1, sex: 'female', age: 19, sibSp: 0, parch: 0, fare: 30.00, embarked: 'S' },
  { id: 29, name: 'Olsen, Mr. Karl', survived: 0, pclass: 3, sex: 'male', age: 39, sibSp: 1, parch: 1, fare: 15.50, embarked: 'Q' },
  { id: 30, name: 'Lurette, Mrs. Claude', survived: 1, pclass: 2, sex: 'female', age: 31, sibSp: 0, parch: 0, fare: 13.00, embarked: 'C' },
  { id: 31, name: 'Kantor, Mr. Sinai', survived: 0, pclass: 2, sex: 'male', age: 25, sibSp: 1, parch: 0, fare: 26.00, embarked: 'S' },
  { id: 32, name: 'Carter, Mrs. William', survived: 1, pclass: 1, sex: 'female', age: 36, sibSp: 1, parch: 2, fare: 120.00, embarked: 'S' },
  { id: 33, name: 'Pears, Mrs. Thomas', survived: 1, pclass: 2, sex: 'female', age: 29, sibSp: 1, parch: 0, fare: 26.00, embarked: 'S' },
  { id: 34, name: 'Goodwin, Master. Sidney', survived: 0, pclass: 3, sex: 'male', age: 1, sibSp: 5, parch: 2, fare: 46.90, embarked: 'S' },
  { id: 35, name: 'Icard, Miss. Amelie', survived: 1, pclass: 1, sex: 'female', age: 38, sibSp: 0, parch: 0, fare: 80.00, embarked: 'C' },
  { id: 36, name: 'Hamalainen, Mrs. William', survived: 1, pclass: 2, sex: 'female', age: 24, sibSp: 1, parch: 1, fare: 26.00, embarked: 'S' },
]

export const passengers: Passenger[] = baseRows.map((row) => ({
  ...row,
  familySize: row.sibSp + row.parch + 1,
}))

export const townName: Record<Passenger['embarked'], string> = {
  S: 'Southampton',
  C: 'Cherbourg',
  Q: 'Queenstown',
}

export function summarizeBy<T extends string>(rows: Passenger[], key: (row: Passenger) => T) {
  const groups = new Map<T, { total: number; survived: number }>()
  rows.forEach((row) => {
    const group = groups.get(key(row)) ?? { total: 0, survived: 0 }
    group.total += 1
    group.survived += row.survived
    groups.set(key(row), group)
  })
  return [...groups.entries()].map(([label, value]) => ({
    label,
    total: value.total,
    survived: value.survived,
    notSurvived: value.total - value.survived,
    rate: value.total ? Math.round((value.survived / value.total) * 100) : 0,
  }))
}

export function ageStatistics(rows: Passenger[]) {
  const values = rows.map((row) => row.age).sort((a, b) => a - b)
  if (!values.length) return null
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length
  const middle = Math.floor(values.length / 2)
  const median = values.length % 2 ? values[middle] : (values[middle - 1] + values[middle]) / 2
  const frequencies = new Map<number, number>()
  values.forEach((value) => frequencies.set(value, (frequencies.get(value) ?? 0) + 1))
  const mode = [...frequencies].sort((a, b) => b[1] - a[1])[0][0]
  const squared = values.reduce((sum, value) => sum + (value - mean) ** 2, 0)
  const populationVariance = squared / values.length
  const sampleVariance = values.length > 1 ? squared / (values.length - 1) : 0
  return {
    count: values.length,
    mean,
    median,
    mode,
    range: values[values.length - 1] - values[0],
    populationVariance,
    sampleVariance,
    populationStdDev: Math.sqrt(populationVariance),
    sampleStdDev: Math.sqrt(sampleVariance),
    min: values[0],
    max: values[values.length - 1],
  }
}

export function ageHistogram(rows: Passenger[]) {
  const bins = Array.from({ length: 8 }, (_, index) => ({
    range: `${index * 10}–${index * 10 + 9}`,
    start: index * 10,
    count: 0,
  }))
  rows.forEach((row) => {
    const index = Math.min(Math.floor(row.age / 10), bins.length - 1)
    bins[index].count += 1
  })
  return bins
}
