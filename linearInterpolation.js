/**
 * Linear Interpolation Module
 * Provides core interpolation functionality for vertical line positioning
 *
 * @module linearInterpolation
 */

/**
 * Linear interpolation between two points
 *
 * Formula: y = y1 + (x - x1) × (y2 - y1) / (x2 - x1)
 *
 * Finds a value at position x between two known points (x1, y1) and (x2, y2)
 * using a straight line.
 *
 * @param {number} x1 - First x-coordinate (time value at first sample)
 * @param {number} y1 - First y-coordinate (position/index at first sample)
 * @param {number} x2 - Second x-coordinate (time value at second sample)
 * @param {number} y2 - Second y-coordinate (position/index at second sample)
 * @param {number} x - Target x-coordinate where we want to interpolate
 * @returns {number} Interpolated y value at position x
 *
 * @example
 * // Find position between samples 10 and 11
 * // Sample 10 is at time 0.0025 sec
 * // Sample 11 is at time 0.00275 sec
 * // We want position at time 0.00265 sec
 * const position = linearInterpolate(0.0025, 10, 0.00275, 11, 0.00265);
 * // Returns: 10.667 (interpolated position)
 */
export function linearInterpolate(x1, y1, x2, y2, x) {
  // Handle edge case: if both x values are the same, prevent division by zero
  if (x1 === x2) {
    return y1; // Return first point
  }

  // Standard linear interpolation formula
  return y1 + ((x - x1) * (y2 - y1)) / (x2 - x1);
}
