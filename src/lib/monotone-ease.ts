/**
 * Builds an ease function (progress 0..1 -> value 0..1) through measured
 * samples using monotone cubic Hermite interpolation (Fritsch-Carlson), so the
 * curve passes through every sample and never overshoots or reverses.
 */
export function createMonotoneEase(
  times: readonly number[],
  values: readonly number[],
): (progress: number) => number {
  const count = times.length
  if (count < 2 || count !== values.length) {
    throw new Error('createMonotoneEase needs two or more matching samples')
  }

  const start = times[0]
  const span = times[count - 1] - start
  const xs = times.map((time) => (time - start) / span)

  const steps: number[] = []
  const slopes: number[] = []
  for (let i = 0; i < count - 1; i++) {
    steps.push(xs[i + 1] - xs[i])
    slopes.push((values[i + 1] - values[i]) / steps[i])
  }

  const tangents: number[] = [slopes[0]]
  for (let i = 1; i < count - 1; i++) {
    const before = slopes[i - 1]
    const after = slopes[i]
    if (before * after <= 0) {
      tangents.push(0)
      continue
    }
    const weightBefore = 2 * steps[i] + steps[i - 1]
    const weightAfter = steps[i] + 2 * steps[i - 1]
    tangents.push((weightBefore + weightAfter) / (weightBefore / before + weightAfter / after))
  }
  tangents.push(slopes[count - 2])

  return (progress) => {
    if (progress <= 0) return values[0]
    if (progress >= 1) return values[count - 1]

    let low = 0
    let high = count - 1
    while (high - low > 1) {
      const middle = (low + high) >> 1
      if (xs[middle] <= progress) low = middle
      else high = middle
    }

    const step = steps[low]
    const t = (progress - xs[low]) / step
    const t2 = t * t
    const t3 = t2 * t
    return (
      (2 * t3 - 3 * t2 + 1) * values[low] +
      (t3 - 2 * t2 + t) * step * tangents[low] +
      (-2 * t3 + 3 * t2) * values[low + 1] +
      (t3 - t2) * step * tangents[low + 1]
    )
  }
}
