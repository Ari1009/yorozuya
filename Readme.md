# Yorozuya

My blog: https://yorozuya-jade.vercel.app

Built with Next.js. Posts are the files in `content/articles`, and the file name is the address.

```
npm install
npm run dev
```

## Add a post

Make `content/articles/my-post.mdx`:

```
---
title: The title
date: 2026-12-29
cover: bridge
excerpt: One line about it.
tags: [Go]
---
```

Then write it in Markdown. `cover` is the name of a picture in `lib/covers.ts`.

## Code readers can run

- ` ```js run ` and ` ```sql run ` get a Run button and can be edited. SQL runs in [PGlite](https://pglite.dev), a Postgres for the browser.
- ` ```js setup ` runs before the blocks that come after it.
- ` ```go demo=queue ` with nothing inside shows and runs `demos/go/queue/main.go`. After changing a program, run `sh scripts/go.sh`.

## Add a cover

The covers are old Japanese woodblock prints that are free to use, printed in two inks. Put a picture in `art`, add a line to `scripts/print.mjs`, run `node scripts/print.mjs` and credit it in `lib/covers.ts`.
