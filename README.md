# CL Tower website

A three-page static hotel website for CL Tower in McLeod Ganj, Dharamshala. It uses HTML, CSS, vanilla JavaScript, local WebP photographs, local fonts and SVG icons. Publish the same files at a domain root or under a repository subdirectory.

## Preview locally

Run this from the project folder, then open [http://127.0.0.1:8000/](http://127.0.0.1:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Python is only for local preview. Hosting requires a static file server. The three public pages are Home, Rooms and Contact Us. The separate `404.html` is served by hosting providers for failed routes.

## Project structure

```text
CL Tower Website/
├── index.html, rooms/index.html, contact/index.html
├── rooms.html, contact.html (redirects for old links)
├── 404.html, robots.txt, .nojekyll
├── README.md, .gitignore
└── assets/
    ├── css/          style.css, responsive.css
    ├── js/           config.js, main.js, gallery.js
    ├── fonts/        self-hosted fonts and OFL licences
    ├── icons/        SVG symbol library
    ├── logo/         temporary logo and favicon
    └── images/       attractions, placeholders, and paths for hotel and rooms
```

## Update hotel information

Edit [assets/js/config.js](assets/js/config.js). Leave unavailable information empty. The public contact links, floating WhatsApp button, reception hours, social links and guest reviews appear only when corresponding values are supplied.

| Update | Where to change it |
| --- | --- |
| Tagline | `tagline` |
| Phone and WhatsApp | `phone` and `whatsapp`. Use the full international number, preferably with the leading plus sign. Ten-digit Indian numbers receive the `91` prefix. |
| Email and reception | `email` and `receptionHours`. Email is shown as an additional contact detail. |
| WhatsApp messages | `messages.default` and `messages.rooms`. Spaces and punctuation are URL-encoded. |
| Services | Fill in the brief description for each confirmed item and set `verified` to `true`. Confirmed facilities appear on Home. |
| Social links | Add named HTTPS URLs to `socials`. |
| Area guide | Update `attractions`. Use a verified hotel pin before adding distance or travel time. |
| Reviews | Add entries to `reviews` with `name`, `text`, `rating`, ISO `date`, `source`, optional HTTPS `url`, optional `photo`, and `verified: true`. Publish only genuine reviews and use source attribution or permission as appropriate. Paste a verified Google review link into `googleReviewsUrl` if available. Samples appear only in the local preview before guest reviews are added. |
| Map | Open the verified hotel pin in Google Maps. Use **Share → Embed a map** and copy the iframe’s `src` into `googleMapsEmbedUrl`. Put the verified share or directions link in `googleMapsDirectionsUrl`. Open the directions and test the embedded pin on both Home and Contact. Until then, the directions link sends Google the supplied street address, and the illustration identifies the town. |

The hotel name and address also appear in static HTML and in the Home structured data. If these change, update the matching HTML and JSON-LD along with the configuration.

### Replace photographs

Put approved property photos in `assets/images/hotel/` and room photos in `assets/images/rooms/`. Use descriptive filenames, compact WebP or AVIF exports and accurate alt text. Fill in `hotelImages.home`, `hotelImages.rooms` and `hotelImages.contact` using objects like the one below. Initial page load uses the hero image in the HTML, so update the three static hero `src` attributes and corresponding image dimensions and responsive sources as well. On Home, update the responsive preload with the same source values or remove it if there is a single small asset. Update the static captions and social images too.

```js
{
  src: "assets/images/hotel/hotel-hero.webp",
  alt: "Replace with an accurate description of the supplied photo",
  width: 1536,
  height: 1024
}
```

For the room gallery, add one such object per photo to `roomImages`. The first three appear on Home, while Rooms displays the entire list. You can supply `fullSrc` for a larger lightbox version, `srcset` and `sizes` for responsive images, and `caption` for the lightbox. To group photographs, add `{ id, name }` entries to `roomCategories` and set each photograph’s `category` to the relevant ID. Update the static images in `index.html` and `rooms/index.html` too so visitors with JavaScript disabled see the same photos. Set `showPreviewImages` to `false` before launch if you want to hide any remaining fallback imagery.

### Image credits and preview assets

Each destination photo links to its Wikimedia Commons original and licence. Individual photographs retain their respective licences. The local WebP files were resized where appropriate and are cropped visually by the page layout. The two typefaces are distributed under the SIL Open Font License with local copies of the terms.

The following local images were generated with built-in ImageGen for this preview. The site labels the images as illustrative.

- `assets/images/placeholders/himalayan-evening.webp` and `himalayan-evening-small.webp` — a wide Dhauladhar-inspired landscape at late afternoon with mist, dark cedars and gold light. Used on Contact.
The homepage uses a supplied exterior illustration with an illuminated CL Tower sign. Its original portrait composition is preserved in the WebP variants under `assets/images/hotel/`; the layout crops the image differently on desktop and mobile.

The five supplied room and view photos are under `assets/images/rooms/`. Home and Rooms use the blue-hour edits under `assets/images/rooms/night/`, made with built-in ImageGen. Each edit has a responsive 640 px WebP and a high-quality WebP at its native dimensions for fullscreen.

#### Evening photo prompts

Use case: lighting-weather. Image 1 is the exact edit target for a premium hotel website. Convert the supplied daytime photograph into a crisp, photorealistic evening image at early blue hour. Change only lighting, exposure and time of day. Keep the original camera position, crop/aspect ratio, furniture, fixtures, building geometry and visible surroundings. Keep material textures and architectural lines sharp, with usable shadow detail, controlled highlights and a natural white balance. No people, new decor, new light fixtures, logos, text or invented amenities. Retain the full original scene with no border. Produce the highest clean native detail supported.

+- `balcony-guest-room.webp` (3:4 portrait) — Turn on the existing ceiling downlights as soft warm white light. The exterior beyond the glass becomes deep blue hour. Preserve the teal headboard, green bedding, white ceiling and existing fan, tile floor, wooden surfaces, glass doors and the existing balcony furniture.
- `balcony-seating.webp` (3:4 portrait) — Render the same hillside and sky at blue hour, keeping the ridges and town readable. Let restrained soft warm spill from the room illuminate the existing wicker chairs and table. Preserve all the glass mullions, overhang geometry, wicker objects, rooftops, and their exact arrangement.
- `valley-outlook.webp` (4:3 landscape) — Convert the bright sun and cloudy daylight to layered cobalt-blue twilight clouds with gentle atmospheric depth. A few subtle warm points of light may come from existing window openings only. Preserve the exact horizon, top-right roof edge, power lines, tree cover, street layout and green rooftops.
- `guest-room-window.webp` (3:4 portrait) — Illuminate the room softly using the existing recessed lights. Show blue-hour sky and hills through the same window. Preserve the ceiling fan, TV, glass panel divisions, seating outside, green runner, teal headboard and white pillows exactly.
- `guest-bathroom.webp` (3:4 portrait) — Give the bathroom believable, warm and clean evening illumination from the existing ceiling lighting, with cooler darkness at the window and mirror. Keep the walls and fittings clearly readable and naturally white. Preserve the existing shower, heater, toilet, basin, mirror, floor and tile pattern. No new fixtures.

## GitHub and deployment

### Upload the project

The existing local checkout uses `origin` for the public [cl-tower-website repository](https://github.com/ss7sauravsingh/cl-tower-website). For a new remote, create an empty repository on GitHub and use its URL in `git remote add origin <repository-url>`. Git must be authenticated with write access to the repository before the first push. Use GitHub’s supported HTTPS credential flow or configure SSH. Review the files before pushing to a public repository.

```sh
git status
git add .gitignore .nojekyll index.html rooms.html contact.html rooms contact 404.html robots.txt assets README.md
git commit -m "Build CL Tower static website"
git push -u origin main
```

### GitHub Pages

GitHub restricts Pages use for online businesses, e-commerce, and sites primarily directed at facilitating commercial transactions or providing commercial SaaS. Review the [GitHub Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before deciding whether to use it for this hotel site. A commercial static host is a portable alternative.

If the intended use is eligible, push the files to `main`. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. Wait for GitHub to report a successful deployment and test the project URL and all three direct page links. The expected project path for this repository is `https://ss7sauravsingh.github.io/cl-tower-website/`. The `.nojekyll` marker serves the files as plain static content. [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

### Connect a Hostinger domain and enable HTTPS

1. In GitHub, verify domain ownership and add the final hostname under **Settings → Pages → Custom domain**. Branch-based publishing may create a `CNAME` file for the final hostname. If publishing elsewhere, add the hostname in that host’s domain settings instead.
2. If Hostinger manages the domain’s authoritative DNS, use **Domains → DNS** in hPanel. For a GitHub Pages subdomain, add a CNAME pointing to `ss7sauravsingh.github.io` without the repository path. For an apex domain, use the records in GitHub’s current guide. Remove conflicting records only for the specific hostnames being changed, and preserve email-related records. If DNS is managed elsewhere, change it there. [GitHub custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) · [Hostinger DNS guide](https://www.hostinger.com/support/1583249-how-to-manage-dns-records-at-hostinger/)
3. Check the DNS records with `dig +short` for the configured hostname and wait until the host reports verification. In GitHub Pages, select **Enforce HTTPS** when it becomes available. Test the main hostname and any aliases over HTTPS.
4. Set `domain` in the site configuration and update each HTML head with its absolute canonical URL, `og:url` and an absolute, approved `og:image`. Use the verified live address in JSON-LD too, plus the verified phone when available. Create `sitemap.xml` with the three absolute canonical page URLs, then add its absolute location to `robots.txt`. Serve `robots.txt` at the origin root when you control it. A repository-subdirectory `robots.txt` does not replace the origin-level file. Submit the final sitemap in the applicable search console.

### Use a commercial static host

Choose a host that permits the intended hotel use. Upload the root HTML files, `robots.txt`, `rooms/`, `contact/` and `assets/` together, or connect the repository and set its publish directory to the root with the build command empty. Configure the host’s custom 404 if necessary. Add DNS records supplied by the host, enable HTTPS, and repeat the page and link checks. The site has no server-side routing and uses relative URLs for the public pages and assets.

## Before production

- Replace the illustrative photographs and temporary wordmark with hotel-approved assets.
- Supply the hotel phone and WhatsApp numbers, verified map pin, and confirmed services. Email, reception hours, social links and genuine, approved reviews can be added as available.
- Confirm the postal code. This build uses the supplied `176215`. [A third-party booking listing](https://www.makemytrip.com/hotels/cl_tower-details-dharamshala.html) uses `176219`.
- Supply the final domain so the sitemap, canonical URLs and social metadata can be finalized.
- Verify each enquiry link on an actual phone once the real numbers are in place. Check the map pin, keyboard navigation, mobile menu, gallery and direct page URLs on the selected host.
