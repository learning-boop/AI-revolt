// One photo from src/photos.js, which fills its box.
export default function Photo({ photo, sizes, hidden, ...rest }) {
  const src = (w) => `/photos/${photo.file}-${w}.webp`
  return (
    <img
      src={src(1200)} srcSet={`${src(640)} 640w, ${src(1200)} 1200w`} sizes={sizes}
      width={photo.width} height={photo.height} alt={hidden ? '' : photo.alt} aria-hidden={hidden || undefined}
      loading="lazy" decoding="async" style={{ objectPosition: photo.focus }} {...rest}
    />
  )
}
