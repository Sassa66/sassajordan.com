# sassajordan.com

Sassa Jordan's website, rebuilt from the original Squarespace site as plain
HTML and CSS. There is no build step: what is in this folder is exactly what
the browser gets. It is hosted for free on GitHub Pages.

## What is where

```
index.html            Home page
about/index.html      About page
contact/index.html    Contact page and contact form
404.html              "Page not found"
home/index.html       forwards the old Squarespace address /home to the home page
assets/css/site.css   all the styling: colours, fonts, layout
assets/js/site.js     the phone menu and the contact form
assets/images/        photos (home/, about/, social/)
assets/video/         the spawning video on the About page
assets/fonts/         Roboto (open licence, see OFL.txt)
```

## Changing things

The easiest way is on github.com:

1. Open the file and click the pencil icon.
2. Make the change.
3. Click **Commit changes**.

The change is live a minute or two later.

To edit on a computer, use a code editor such as Visual Studio Code. Don't use
TextEdit: it shows HTML files as a formatted page, and saving from there
overwrites the code.

**Text.** Open the page's `index.html` and edit the words between the tags.

**A photo.** Upload the new picture into `assets/images/…`. On github.com,
open the folder and use **Add file → Upload files**. Then change the `src="…"`
of the `<img>`.
- Uploading it under the old file's name replaces the photo without changing
  the page.
- JPEG, at most about 2000 px wide, keeps pages fast.
- Photos fill their box and are cropped from the centre.

**Colours and fonts.** At the top of `assets/css/site.css`.

**Layout.** Pages use the same grid as Squarespace's "Fluid Engine". Each block
says where it sits:

```html
<div class="block photo" style="--m: 3/2/10/10; --d: 2/14/12/26">
```

`--d` is for computers and `--m` for phones. Each one reads *top row / left
column / bottom row / right column*. Each number is a grid line, not a cell.

- **Computers** have 24 columns, between lines 2 and 26. Lines 1 and 27 are the
  page edges.
- **Phones** have 8 columns, between lines 2 and 10.
- Each section sets its number of rows with `--rows-d` and `--rows-m`.
- Rows have a fixed height but grow when text needs more room.

**The header.** The header and phone menu are copied at the top of every page.
If you add a page, add its link in all of them.

## Previewing on your computer

```sh
cd ~/sassajordan.com
python3 -m http.server 8000
```

Then open http://localhost:8000.
- On a Mac without Python, the first run offers to install Apple's developer
  tools.
- Opening `index.html` directly doesn't work: the menu links need this small
  server.

## Contact form

Messages are sent through [Web3Forms](https://web3forms.com). It is free for
up to 250 messages a month and needs no account.

1. On web3forms.com, enter the email address that should receive the
   messages. An access key arrives by email. Check the junk folder too.
2. In `contact/index.html`, put the key between the quotes of
   `data-access-key=""` on the `<form>` line. The key is meant to be public.
3. Send yourself a test message.

Until a key is set, pressing **Send** opens the visitor's own email program
with the message already filled in.

## Putting it on GitHub (first time)

In these steps, USERNAME stands for the GitHub account's name.

1. Sign in at github.com, or create a free account.
2. Make a new repository: **+** at the top right, then **New repository**.
   - Any name works, for example `sassajordan.com`.
   - Choose **Public**. Pages is free only for public repositories.
   - Don't add a README, .gitignore or licence.
3. On the empty repository's page, click **uploading an existing file**.
4. In Finder, open this folder and press **Cmd+Shift+.** to show hidden files.
   Select everything inside the folder (Cmd+A) and drag it onto the web page.
   - Drag what is inside the folder, not the folder itself: `index.html` must
     end up at the top level.
   - The list should show paths such as `about/index.html` and `assets/…`.
5. Click **Commit changes**.
6. Go to **Settings → Pages**. Under "Build and deployment", choose
   **Deploy from a branch**, then branch `main` and folder `/ (root)`, and
   click **Save**.
7. About a minute later the site is at
   `https://USERNAME.github.io/sassajordan.com/`; the last part is the
   repository's name. At this address the 404 page has no styling; on the real
   domain it looks right.

## Domain: moving www.sassajordan.com from Squarespace

The domain is registered at Squarespace Domains. Only its DNS records change.
- The domain and the website plan are separate subscriptions. Cancelling the
  website plan does not cancel the domain.
- No email uses this domain, so nothing else is affected.

1. **Claim the domain on GitHub:** click your profile picture, then
   **Settings → Pages → Add a domain**, and enter `sassajordan.com`. GitHub
   shows a TXT record.
2. **Squarespace → Domains → sassajordan.com → DNS:** add that TXT record.
   - Host: `_github-pages-challenge-USERNAME`, leaving off `.sassajordan.com`.
   - Value: the code GitHub shows.
   - Back on GitHub, click **Verify**. If it fails, wait a few minutes and try
     again.
   - This stops anyone else from using the domain on GitHub.
3. **On the same DNS page:**
   - Delete the "Squarespace Defaults" records: the `A` records for `@`
     and the `www` CNAME to `ext-sq.squarespace.com`.
   - Add four `A` records for `@`: `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153`.
   - Add a `CNAME` record: `www` → `USERNAME.github.io`.
4. **GitHub, straight after step 3:** in the repository's
   **Settings → Pages**, set **Custom domain** to `www.sassajordan.com` and
   click **Save**.
   - Once the certificate is ready, tick **Enforce HTTPS**. This takes minutes
     to an hour.
   - If the certificate never appears, remove the custom domain and add it
     again.
5. Check that https://www.sassajordan.com, https://sassajordan.com and the
   contact form all work. For a few hours some visitors may still get the
   Squarespace site, until old DNS answers expire.
6. **A day or two later:**
   - Save anything you still want from Squarespace.
   - Cancel the Squarespace website plan.
   - Keep the domain, with auto-renew on. It is registered until December 2027.
