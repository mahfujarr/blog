# Mahfujar's Blog

The source for my personal blog at [mahfujarr.xyz/blog](https://mahfujarr.xyz/blog).

Built with [Astro](https://astro.build/), the site uses Markdown files for posts and generates a fast static website.

## Local development

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Writing a post

Add a Markdown file to `src/content/posts/` with frontmatter like this:

```yaml
---
title: "My new post"
description: "A short summary of the post."
pubDate: 2026-12-24
category: "Personal"
tags: ["learning"]
---
```

## Images and galleries

Place images in `public/images/` and reference them from Markdown with the `/blog/images/` path:

```markdown
![A descriptive caption](/blog/images/image-name.jpg)
```

For multiple images, use an `image-gallery` figure:

```html
<figure class="image-gallery">
  <img src="/blog/images/photo-one.jpg" alt="First photo" />
  <img src="/blog/images/photo-two.jpg" alt="Second photo" />
  <figcaption>Swipe or scroll horizontally to view the other photo.</figcaption>
</figure>
```

Multiple-image galleries scroll horizontally. Single-image galleries behave like regular responsive images.
