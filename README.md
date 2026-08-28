# Your website — how it works and how to put it online

Everything here is plain HTML, CSS and a little JavaScript. There is nothing to install, nothing to compile and no monthly fee. You can open any file in a browser right now by double-clicking it.

---

## 1. Making it yours (do this first, it takes about twenty minutes)

**Your name.** It appears in the header, the footer and the page titles. Open each `.html` file in a plain text editor and use find-and-replace to change `Raghavan Parthasarathy` to whatever you want shown. There are seven files: `index.html`, `about.html`, `cv.html`, `publications.html`, `teaching.html`, `blog.html`, `contact.html`, plus the one post inside the `blog` folder.

**Your photo.** Save it as `profile.jpg` inside `assets/img/`. Square works best, at least 800 by 800 pixels, and a plain or softly blurred background looks best against the dark hero. Until you add it, a placeholder shows instead — nothing breaks.

**Your email and links.** Open `contact.html`. Change `docragmbbs@gmail.com` in two places: once in the visible link near the top, and once in the short script at the bottom. Then replace the LinkedIn, ORCID, Google Scholar and X addresses with your own, or delete the ones you do not use.

**Your CV as a PDF.** Save it as `Raghavan-Parthasarathy-CV.pdf` inside the `assets` folder, or change the file name in `index.html` and `cv.html` to match whatever you call it.

**Your current posts.** In `index.html`, look for `now-item`. Two are filled in — KCDH and NDMC. Copy one block to add a third, or delete one if a post ends.

**Everything else.** Every page is full of placeholder text written to show you what belongs there. Replace it as you go. Nothing will break if you leave some of it for later.

---

## 2. Putting it online, free, on GitHub Pages

This gives you an address like `parthasarathyr.github.io`, free hosting with no ads, and a secure padlock. It stays free forever.

1. Go to **github.com** and make an account if you do not have one. Your username becomes part of your web address, so pick it carefully — something like `drraghavan` is better than `rag1987`.

2. Click the **+** at the top right, then **New repository**.

3. Name the repository exactly `yourusername.github.io`, using your real username. This exact name is what makes GitHub treat it as a website. Set it to **Public**, and click **Create repository**.

4. On the next page click **uploading an existing file**.

5. Drag in everything from this folder — all the `.html` files, and the `assets`, `blog` and `tools` folders. Drag the folders themselves, not their contents. Wait for the upload to finish, then click **Commit changes**.

6. Wait two or three minutes, then visit `https://yourusername.github.io`. It is live.

If the page does not appear, go to **Settings → Pages** in your repository and make sure the source is set to *Deploy from a branch*, branch `main`, folder `/ (root)`.

### Changing something later

Open the file on GitHub, click the pencil icon, edit, and click **Commit changes**. The live site updates in about a minute. For a new photo or PDF, use **Add file → Upload files**.

---

## 3. Using your own domain name later

Buy a domain from any registrar — expect around ten to fifteen dollars a year, which is the only cost you would ever have.

1. In your repository go to **Settings → Pages → Custom domain**, type your domain and save.
2. At your registrar, add these DNS records:
   - four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`
   - one `CNAME` record for `www` pointing to `yourusername.github.io`
3. Wait an hour, then tick **Enforce HTTPS** back on the GitHub page.

---

## 4. Writing a blog post

Two ways. The easy one first.

### The easy way

Open `tools/new-post.html` in your browser by double-clicking it. Type your post, watch the preview, then press **Download the post file** and **Copy the posts.js block**. Put the downloaded file into the `blog` folder, paste the copied block into `blog/posts.js` just under the line `window.POSTS = [`, and upload both to GitHub. Done.

If a post already sits there, put a comma between the two blocks.

### The manual way

Copy `blog/why-i-started-writing.html`, rename it, edit the four lines marked at the top and the text between the two `POST BODY` markers, then add an entry to `blog/posts.js`. Same result, more typing.

---

## 5. Adding a publication

Open `publications.html`. Copy any one of the `<li class="pub">` blocks, paste it at the top of the list, and edit it. The `data-cat` attribute controls which filter button it appears under — use `original`, `review`, `chapter` or `abstract`.

---

## 6. Adding a lecture or course

Open `teaching.html`. The course cards near the top are one block each. Further down, each module is one `acc-item` block — copy one, paste it, and give it a new `id` and matching `aria-controls` (`acc-5`, `acc-6`, and so on; these two must always match).

To put a video in, find the commented-out block inside module one, remove the `<!--` and `-->` around it, and swap `VIDEO_ID` for the code at the end of your YouTube or Vimeo link.

---

## 7. If you later want to sell courses or run a company from this

Nothing here blocks that. When the time comes, three things slot in without a rebuild:

- **A payments page** — Razorpay, Stripe or Gumroad all give you a link you can point a button at.
- **A mailing list** — Buttondown and MailerLite both have free tiers and give you a form to paste in.
- **A company section** — copy `about.html`, rename it, and add it to the six navigation links in each file.

---

## 8. Things worth knowing

**Changing the colours.** Open `assets/css/style.css`. The first thirty lines hold every colour on the site. Change `--accent` and the whole site changes with it.

**The typeface** is Carlito, which is a free typeface built to be metrically identical to Calibri. Visitors who have Calibri installed see Calibri; everyone else sees something indistinguishable from it.

**Light and dark.** The site opens dark. The small sun or moon button in the header switches it. If you would rather it opened light, change `data-theme="dark"` to `data-theme="light"` in the second line of every HTML file.

**It works offline.** Nothing here calls out to a server except the typeface. If a visitor is offline the site still works, in a system font.

**Search engines.** Google will find it on its own within a few weeks. To speed that up, submit your address at `search.google.com/search-console`.
