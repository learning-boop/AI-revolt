// Small helpers shared by the placard and the pledge card.
export const FONT = '"Anek Latin Variable", Arial, sans-serif'

export async function fontsReady() {
  try {
    await Promise.all([document.fonts.load(`800 40px ${FONT}`), document.fonts.load(`500 40px ${FONT}`), document.fonts.load('40px "Caveat Brush"')])
  } catch { /* the fallback font is fine */ }
}

// Largest size (down to `min`) at which `text` fits in `max` pixels.
export function fitText(g, text, max, size, weight, min = 26) {
  let s = size
  do { g.font = `${weight} ${s}px ${FONT}`; s -= 4 } while (g.measureText(text).width > max && s > min)
}

export function wrapLines(g, text, max) {
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word
    if (line && g.measureText(next).width > max) {
      lines.push(line)
      line = word
    } else line = next
  }
  return [...lines, line]
}

export function downloadCanvas(canvas, filename) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error('The image could not be created'))
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = filename
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 2000)
      resolve()
    }, 'image/png')
  })
}
