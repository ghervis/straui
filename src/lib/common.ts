const irregularPlurals = {};

export function pluralize(count: number, singularWord: string): string {
  if (1 === Math.abs(count)) {
    return singularWord;
  }

  if (irregularPlurals[singularWord]) {
    return irregularPlurals[singularWord];
  }

  return `${singularWord}s`;
}
