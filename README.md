# AI REVOLT website

React 19 + Vite, with GSAP for scroll motion and three.js for one optional 3D scene. Pages are pre-rendered at build time.

    npm install
    npm run dev      # local development
    npm run build    # production files in dist/

- All text: `src/content.js` and the opening lines in `src/components/Hero.jsx` and `Story.jsx`
- Contact address: `EMAIL` in `src/content.js`
- Colours and type: top of `src/styles.css`
- Particle shapes: `src/particles/shapes.js`
- Logo: `src/logo.js`. Run `node scripts/make-logo.mjs` after a change. Files for print and social media are in `brand/`
- Share image: `public/og.png`. Its address is set in `index.html`; update it if the domain changes.

The AI Law Watch entries carry a "last checked" date. Recheck the entries and update `LAWS_CHECKED` together.
- Photos and their credits: `src/photos.js`, with the files in `public/photos/`
- Privacy page: `src/Privacy.jsx`. It is a draft for legal review.

## Signing

The join form sends signatures to the address in the environment variable `VITE_SIGN_ENDPOINT`.
While that is empty, the form opens the visitor's email app instead. The service must:

- `POST` JSON `{ name, email, country, type, protections, campaign, consent, updates, website, elapsed }`
  and answer 200 (signed), 409 (email already signed), 400 (not valid) or 429 (too many attempts).
  Run the checks in `src/lib/signature.js` again on the server, and reject posts where `website`
  is filled in (a trap for bots).
- `GET` returns `{ "count": 123 }`, the real number of signatures. It is shown from 50 upwards.
