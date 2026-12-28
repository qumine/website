# QuMine website

This is the source of [qumine.io](https://qumine.io/), the page that introduces the three QuMine projects. It is built with [Astro](https://astro.build/). Each project has its own site and documentation.

| Project | Site | Source |
| --- | --- | --- |
| QuMine Server | [server.qumine.io](https://server.qumine.io/) | [qumine/server](https://github.com/qumine/server) |
| QuMine Operator | [operator.qumine.io](https://operator.qumine.io/) | [qumine/operator](https://github.com/qumine/operator) |
| QuMine Gateway | [gateway.qumine.io](https://gateway.qumine.io/) | [qumine/gateway](https://github.com/qumine/gateway) |

## Build locally

Use Node.js 26.

```sh
npm ci --ignore-scripts
npm run build
npm run preview
```

Open the printed URL. The build also checks headings, image alt text and links within the site. Use `npm run dev` while editing.

## Where to edit

| Content | Source |
| --- | --- |
| Project descriptions | [projects.ts](src/projects.ts) |
| Homepage | [index.astro](src/pages/index.astro) |
| 404 page and its `404` event | [404.astro](src/pages/404.astro) |
| Colors and fonts | [theme.css](src/styles/theme.css), matching `site/src/styles/theme.css` in the project repositories |
| Social preview image | [social.png](public/images/social.png), which shows the homepage headline |
| Page views and outbound clicks | [analytics.mjs](analytics.mjs) |

Leave version numbers and commands to the project documentation, so this page doesn't go out of date with each release.

## Publish

[Pull Request](.github/workflows/pull-request.yml) builds and checks every change. A push to `main` runs [Release](.github/workflows/release.yml), which deploys `dist/` to GitHub Pages.

## Artwork

The project logos and islands come from the project repositories and were rendered in Blender Cycles. Each island has a daylight and a dusk version. Block materials use [Vanilla Normals Renewed by Poudingue](https://github.com/Poudingue/Vanilla-Normals-Renewed) and the [CC0 16×16 Block Texture Set by ARoachIFoundOnMyPillow](https://opengameart.org/content/16x16-block-texture-set). The site ships only the rendered scenes.
