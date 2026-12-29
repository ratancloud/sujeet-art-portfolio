# Sujeet Arts · v2

Static English and Hindi portfolio for Sujeet Kumar. The public site uses HTML, CSS and JavaScript. A local Node.js tool manages the catalogue and generates the pages. There is no dependency installation, public admin panel, customer file storage or checkout. Customers attach their own photo in WhatsApp and agree on price, payment and delivery with Sujeet.

## Run locally

Use Node.js 22 or newer and run these commands from the repository root.

```powershell
node tools/build.mjs
node tools/studio/server.mjs
```

Open the [local site](http://127.0.0.1:4173/) or [local studio](http://127.0.0.1:4173/tools/studio/). Stop the server with Ctrl+C. The studio listens on the loopback interface and accepts changes from its own origin. Keep it on your computer. Set `STUDIO_PORT` to change the port. For a quick offline look, open `index.html` in a browser with JavaScript enabled.

## Add or change a work

1. Choose **Add artwork** or select an existing entry. Select a JPEG, PNG or WebP up to 25 MB. The browser prepares three WebP sizes, samples colours and suggests a permanent URL ID. Click a detail in the image to centre the magnifier. Keep your original files separately.
2. Optionally attach a browser-compatible MP4 up to 60 MB and enter its publication date. Use **Video only** for a studio clip with a cover. It appears in the video section without an artwork page. Choose an art category for a painting with an accompanying video.
3. Use a unique lowercase ID with hyphens. The ID stays fixed after saving. Enter a lower display order to move a work earlier. Check **Show in homepage carousel** for featured art. The first active work is the fallback if none are featured.
4. Enter the title, description, short commission invitation and image description in English and Hindi. The medium is optional in both. Choose a dark accent and a pale paper colour. Visitors can tap a palette sample to try it and tap again to reset.
5. **Preview** the phone and desktop layouts in both languages. **Save & rebuild** writes local media, the record and the public pages. **Archive** and **Restore** control visibility and preserve the local record and media. Keep at least one active artwork.
6. Review the result and run the tests and release build below. Each save stays on your machine until you publish a fresh release. Changes to the shared templates and styles also require a rebuild.

## Project map

| Location | Purpose |
| --- | --- |
| `content/settings.json` | Canonical domain, WhatsApp digits including country code, Instagram, GA4 ID and categories |
| `content/artworks/*.json` | One work per file, with English and Hindi values stored in that order, media, order, colour and focus |
| `content/artist.json`, `services.json`, `faq.json` | Biography, service copy and answers |
| `assets/images/`, `assets/videos/`, `assets/fonts/` | Local media, web fonts and font licences |
| `assets/css/` | Layout, typography, components, animation and responsive styles |
| `assets/js/` | Navigation, carousel, magnifier, gallery, video, consent, analytics and startup |
| `tools/content.mjs`, `tools/utilities/` | Route list, validation, bilingual helpers, metadata and WhatsApp messages |
| `tools/components/`, `tools/pages/` | Reusable components and page templates |
| `tools/seo/` | Canonicals, language alternates, social previews, JSON-LD, robots and image sitemap |
| `tools/build.mjs` | Static generator and ordered CSS and JavaScript bundling |
| `tools/studio/` | Local editor, file processing and preview server |
| `tests/` | Automated catalogue, output consistency, link and analytics checks |
| `index.html`, `gallery/`, `about/`, `contact/`, service folders, `artwork/`, `hi/` | Generated public routes. Hindi mirrors English under `hi/` |
| `assets/site.css`, `assets/site.js`, `robots.txt`, `sitemap.xml` | Generated files. Edit the sources above |
| `404.html` | Standalone error page |
| `dist/` | Generated production files only. Excluded from Git |

## Analytics

Tracking is disabled while the measurement ID is empty. Set `GA_MEASUREMENT_ID` in the build environment or `measurementId` in `content/settings.json` to your public GA4 ID beginning with `G-`. Rebuild the site. The environment variable takes precedence.

The Google tag loads after opt-in. Visitors can change their choice under **Analytics settings** in the footer. The site saves the choice in browser storage when available. On localhost, [debug mode](http://127.0.0.1:4173/?debug) logs consented events to the browser console and `window.studioEvents` without contacting Google.

- Use `whatsapp_click` as the GA4 key event for enquiries. It counts a click. Only the artist can confirm whether a message was sent and a sale took place.
- `order_similar_click` is a subset of the same clicks. Avoid counting both as conversions. Compare `placement`, `artwork`, `language` and `page` to identify useful entry points.
- Other events cover page and artwork views, carousel selections, gallery filters, zoom, video starts and completions, Instagram clicks and language changes.
- The custom click events omit the phone number, message and destination URL. Disable automatic outbound click measurement in the GA4 stream to keep WhatsApp URLs out of automatic reports. Review data collection and test against your own property before launch.

## Test and publish

```powershell
node --test tests/*.test.mjs
node tools/build.mjs --dist
tar.exe -a -cf sujeetarts-v2.zip -C dist .
```

The equivalent npm scripts are `npm run build`, `npm run studio`, `npm test` and `npm run release`. The release command builds `dist/`. The archive command packages its contents.

Publish only the contents of `dist/` to the web root. Replace the prior release so removed media and archived pages are no longer public. Vercel settings in `vercel.json` point to this output directory. For other hosts, serve directory index files and `404.html` with HTTPS. Verify the WhatsApp destination +91 95064 72794, the artist biography, media permissions and commission terms before going live.

Use `https://www.sujeetarts.shop/` as the primary host, redirect the bare domain there and keep trailing slashes for directories. Verify the domain in Search Console and submit [the sitemap](https://www.sujeetarts.shop/sitemap.xml) after publishing. The build includes 16 base pages and two pages per published artwork. Search engines can read the public content without JavaScript. Indexing and rankings depend on the search service.

## Media credits

The initial nine artworks, workshop cover and artist photo are local exports from [@sketchartistrj](https://www.instagram.com/sketchartistrj/). The catalogue links to individual posts. [Artist photo](https://www.instagram.com/sketchartistrj/p/Df3wp5ExCqU/) and [BHU workshop](https://www.instagram.com/sketchartistrj/reel/DhhBFq6MB9b/) are from the same account. The workshop, tomato and sunflower clips are silent H.264 tracks. Videos load on request. The desk background is AI-generated. The site uses a curated snapshot of posts. Add future work in the studio.
