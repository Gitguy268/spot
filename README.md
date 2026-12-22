# Spot

A Spot-themed one-page site with photo stories, customer quotes, a gallery and a product collection.

**Project page:** [gitguy268.github.io/spot](https://gitguy268.github.io/spot/) · [spot-snowy-six.vercel.app](https://spot-snowy-six.vercel.app)

## Run it locally, step by step

1. **Install [Node.js](https://nodejs.org) 20** or newer.

2. **Get the code:**

   ```sh
   git clone https://github.com/Gitguy268/spot.git
   cd spot
   ```

3. **Install the dependencies:**

   ```sh
   npm install
   ```

4. **Start it:**

   ```sh
   npm run dev
   ```

5. **Open <http://localhost:3000/>** in your browser. Press `Ctrl+C` in the terminal to stop.

## How it is built

It uses Next.js with the App Router, TypeScript and Tailwind CSS. The page is `app/page.tsx`, the four sections are in `components/sections` and their content is in `data`. The photos load from Unsplash.
