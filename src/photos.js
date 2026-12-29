// Every photo on the site. Files are in public/photos as <file>-640.webp and <file>-1200.webp.
// All are free to use under the Unsplash licence (unsplash.com/license). The people in them are
// not members or supporters, so never add names, quotes or claims to these photos.
// To use your own photo, save both sizes and change `file`, `size` (of the larger one) and `alt`.
const photo = (file, size, focus, alt, by, page) => ({ file, width: size[0], height: size[1], focus, alt, by, page: `https://unsplash.com/photos/${page}` })

export const PHOTOS = {
  hands: photo('hands', [1200, 800], '45% 40%', 'A crowd of people raising their hands', 'Elissa Garcia', 'sQUmDRqY8SA'),
  scan: photo('scan', [1200, 2136], '50% 40%', 'A woman with digital characters projected across her face', 'isco', 'IT9jO_y7E0g'),
  arm: photo('robot-arm', [1200, 795], '55% 50%', 'A large industrial robot arm in a white room', 'Zhenyu Luo', 'kE0JmtbvXxM'),
  tablet: photo('tablet', [1200, 800], '55% 50%', "A child's hands using a coding app on a tablet", 'Robo Wunderkind', 'hLvQ4-QEBAE'),
  doctor: photo('doctor', [1200, 800], '100% 50%', 'A doctor reading medical scans on two screens', 'Accuray', '6pQPFuD7nJY'),
  cameras: photo('cameras', [1200, 800], '30% 60%', 'Two people standing under a wall covered in security cameras', 'Matthew Henry', 'fPxOowbR6ls'),
  justice: photo('justice', [1200, 800], '6% 0%', 'A statue of Lady Justice holding up a pair of scales', 'Gaétan Marceau Caron', 'BEKde68fePU'),
  news: photo('news', [1200, 800], '50% 50%', 'A hand holding a phone that shows a news website', 'Rich Tervet', 'i8r3Kt2-mr8'),
  engineers: photo('engineers', [1200, 800], '65% 50%', 'Two women working at computers in a factory', 'EqualStock', 'eOVJ0xyb_ck'),
}

// One photo for each of the seven pillars, in order.
export const PILLAR_PHOTOS = ['cameras', 'arm', 'tablet', 'doctor', 'justice', 'news', 'engineers']
