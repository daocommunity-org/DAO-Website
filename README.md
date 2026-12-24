# The DAO Community · VIT Chennai

The club website features event galleries, the DeFy hackathon, a customizable community pass, and Web3 learning resources. It uses the Next.js App Router, React, TypeScript, and Tailwind CSS.

## Local development

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev`, then open [localhost:3000](http://localhost:3000).

Run `npm run typecheck` and `npm run build` before publishing. Use `npm start` to preview the production build.

## Updating the galleries

Add approved photos to `public/gallery/defy26` or `public/gallery/neuraldao2`. The gallery reads these folders at build time. Rebuild after adding media.

- Use JPEG, PNG, WebP, or AVIF images. A file named `18-Team-demos.jpg` displays the caption “Team demos”.
- Append `-portrait` before the extension for a tall tile.
- Pair each MP4 with a matching preview, such as `19-Closing-talk.mp4` and `19-Closing-talk.poster.jpg`.

The album loader lives in `lib/gallery.ts`. Other event albums and homepage sections are defined in `components/community.tsx`.
