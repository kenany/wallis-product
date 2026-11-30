/**
 * Estimates pi using the Wallis product.
 *
 * @param n Number of terms of the Wallis product to evaluate.
 * @returns An approximation of pi. Larger values of `n` approach pi from
 * below.
 *
 * @example
 * ```ts
 * wallis(10);
 * // => 3.0677038066434976
 * ```
 */
export function wallis(n: number): number {
  let product = 1;
  for (let i = 1; i <= n; i++) {
    product *= ((2 * i) / (2 * i - 1)) * ((2 * i) / (2 * i + 1));
  }
  return 2 * product;
}
