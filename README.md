# 📊 Vertical Line Interpolation Demo

## Overview

This is a minimal demo project showing how **vertical lines align correctly** across multiple COMTRADE files with **different sampling rates** using **linear interpolation**.

## Problem Statement

When viewing multiple COMTRADE files with different sampling rates:

- File 1 might have 4000 Hz (4000 samples/second)
- File 2 might have 1000 Hz (1000 samples/second)

The timestamps won't align. A vertical line at 0.5 seconds appears at different positions across files because the sample indices don't match.

**Solution**: Use linear interpolation to find the exact interpolated position between adjacent samples.

## How It Works

### 1. **Different Sampling Rates**

```
File 1 (4000 Hz):  Sample 0 at 0.000 sec, Sample 1 at 0.00025 sec, ...
File 2 (1000 Hz):  Sample 0 at 0.000 sec, Sample 1 at 0.001 sec, ...
```

### 2. **Finding Position for Vertical Line**

When you move the slider to time `0.5` seconds:

**File 1**:

- May need interpolation between Sample 1999 (0.49975 sec) and Sample 2000 (0.50000 sec)
- Uses `linearInterpolate()` to find exact position: 1999.667

**File 2**:

- May need interpolation between Sample 499 (0.499 sec) and Sample 500 (0.500 sec)
- Uses `linearInterpolate()` to find exact position: 499.667

### 3. **Linear Interpolation Formula**

```
y = y1 + (x - x1) × (y2 - y1) / (x2 - x1)

Where:
  x1 = time at sample 1
  x2 = time at sample 2
  y1 = sample number 1
  y2 = sample number 2
  x  = target time
  y  = interpolated sample position
```

## Features

✅ **Two Charts Side-by-Side**: Compare different sampling rates  
✅ **Interactive Slider**: Move vertical line and see interpolation happen  
✅ **Real-Time Calculation**: Shows adjacent samples and interpolated position  
✅ **Adjustable Rates**: Change sampling rates dynamically  
✅ **Data Table**: Shows exact values and indices  
✅ **Visual Highlighting**: Orange circles show adjacent samples used for interpolation

## Usage

### Open in Browser

```bash
# Simply open the file in any modern browser
index.html
```

### Interactive Controls

1. **Vertical Line Position Slider**

   - Drag to move the red dashed line across time
   - Shows exact time value

2. **File Rate Selectors**

   - Change sampling rates: 1000 Hz, 2000 Hz, or 4000 Hz
   - Regenerate data button to create new waveforms

3. **Data Inspection**
   - Information panel shows:
     - Vertical line time position
     - Adjacent samples for each file
     - Interpolated position in each chart
   - Data table shows sample values and indices

## File Structure

```
vertical-line-demo/
├── index.html                    # Main demo UI (single HTML file)
├── linearInterpolation.js        # Linear interpolation function (ES6 module)
└── README.md                     # This file
```

## Key Concepts Demonstrated

### 📌 Sampling Rate

- **Definition**: Number of samples measured per second (Hz)
- **Example**: 4000 Hz = 4000 samples/second = 0.00025 second interval
- **Formula**: `time = sampleNumber / samplingRate`

### 📌 Interpolation Problem

Without interpolation, vertical lines only align at exact sample positions.  
With interpolation, they align at ANY time position.

### 📌 Linear Interpolation

Finds values between two known points using a straight line.  
Essential for synchronized visualization across files with different temporal resolution.

## Example Scenario

**Your Boss's Request:**

> "When I load multiple COMTRADE files with different sampling rates, the vertical line should align across all charts when positioned at the same time."

**This Demo Shows:**
✅ How vertical lines at the SAME TIME appear at different sample indices  
✅ How to calculate EXACT interpolated position using `linearInterpolate()`  
✅ Why adjacent samples (shown in orange) are needed for calculation  
✅ How it works with ANY sampling rate combination

## Technical Details

### linearInterpolation.js

```javascript
export function linearInterpolate(x1, y1, x2, y2, x)
```

**Parameters:**

- `x1`: Time at first sample
- `y1`: Sample number/index 1
- `x2`: Time at second sample
- `y2`: Sample number/index 2
- `x`: Target time for interpolation

**Returns:** Interpolated sample position (can be fractional)

## Integration into Main Project

To use in the main COMTRADEv1 project:

1. Copy `linearInterpolation.js` to `src/utils/`
2. Import in `chartManager.js` or `renderComtradeCharts.js`
3. When rendering vertical lines, use the interpolated position instead of nearest sample index
4. This ensures alignment across multiple files with different sampling rates

## Browser Requirements

- Modern browser with ES6 module support (Chrome 61+, Firefox 67+, Safari 10.1+, Edge 79+)
- Canvas API support
- JavaScript enabled

## Notes

- Demo uses sine wave data for visualization
- Real COMTRADE data would show actual measurements (current, voltage, etc.)
- Interpolation accuracy: ± microseconds (depends on sampling rate)
- Works with any sampling rate combination

---

**Created for demonstrating vertical line interpolation across multi-rate COMTRADE files** 🚀
