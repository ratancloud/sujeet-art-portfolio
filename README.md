# Sujeet Arts

Open index.html directly, or serve the folder with a static HTTP server. The delivered HTML, CSS, JavaScript, WebP images and fonts work without a build or third-party requests. Instagram and WhatsApp open only when a visitor follows a link.

## Editing

- Edit the number, gallery, commission descriptions and FAQ in tools/content.mjs. The number uses the country code and digits only.
- Shared page templates and translations live in tools/build.mjs. Run `node tools/build.mjs` from the project root after editing either module. It regenerates the English and Hindi HTML and sitemap. No npm install is required.
- Update assets/site.css and assets/site.js directly. The gallery uses image filenames in assets/images. A matching -small.webp file is used automatically when available.
- The showcase entries in tools/content.mjs set the homepage carousel order and bilingual copy. Each key matches the corresponding artwork filename without the extension. Titles come from works. The headline stays fixed in tools/build.mjs, while the matching data-art rules in assets/site.css set the accent colour and paper tint. The quote button uses that artwork’s Instagram link. The slideshow advances every seven seconds until a visitor selects a piece or pauses it. Reduced motion starts it paused.
- To rebuild the upload package in PowerShell, run the following command from the project root.

```powershell
tar.exe -a -cf sujeetarts-site.zip index.html 404.html robots.txt sitemap.xml assets about contact gallery hi charcoal-portrait pencil-sketch couple-sketch family-portrait
```

## Launch

1. Confirm the WhatsApp destination +91 95064 72794 from the handwritten note and the available commission types with Sujeet. Confirm permission to publish the Instagram portfolio and portrait on the domain.
2. Extract the website ZIP at the web root of sujeetarts.shop. Use HTTPS, serve index.html inside directories and configure 404.html for missing pages.
3. Test the WhatsApp links on a phone, verify the domain in Google Search Console and submit https://sujeetarts.shop/sitemap.xml. Hosting and search account changes are separate from this local build.

## Image sources

The nine artworks, workshop cover and artist photo are local WebP exports of public posts on [@sketchartistrj](https://www.instagram.com/sketchartistrj/). Each gallery record includes its original post path. The artist photo comes from [this post](https://www.instagram.com/sketchartistrj/p/Df3wp5ExCqU/). Three gallery works use smaller reel covers. The two newest paintings are [A Quiet Smile](https://www.instagram.com/sketchartistrj/p/Dhe2ee-soQL/) and [Peacock in the Grove](https://www.instagram.com/sketchartistrj/p/DhVvztvMi4G/). Gallery titles describe the images. The charcoal portrait, landscapes and other artworks are from the profile. The paper and pencils in desk.webp are an AI-generated background. Font licences are in assets/fonts.

The homepage's Watch me paint link opens [Sujeet’s BHU workshop reel](https://www.instagram.com/sketchartistrj/reel/DhhBFq6MB9b/). The workshop, tomato and sunflower reels are silent H.264 video tracks under assets/videos. They load only when opened. The two short clips show finished artwork. Original Instagram links are available in the viewer. Confirm that Sujeet has permission to publish the media, including the workshop footage, before deployment.

The site is a snapshot of the selected posts. To add video to a gallery entry, put the authorised MP4 in assets/videos with the same base name as its poster in assets/images, add the key and playback duration to videos in tools/content.mjs and run the build. The gallery includes video entries in the Videos filter automatically.

No testimonials, reference photographs, payment collection, tracking scripts, guaranteed delivery regions or prices are included.
