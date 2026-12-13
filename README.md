# Snowlight Cards

Static website (`site/`) plus three payment functions (`netlify/functions/`). No packages to install.

## 1. Fill in your details
- `site/assets/config.js`: business name, support email, phone, address.
- `site/assets/catalog.js`: prices, cards, messages, categories.
- Read `site/terms.html`, `privacy.html`, `refunds.html`. They are drafts. Change them to match how you really work (refund window etc.).

## 2. Publish on Netlify
Use one of these so that the payment functions are deployed.

**A. GitHub (recommended)**
1. Create a GitHub repository and upload everything inside this `snowlight` folder (`netlify.toml` must be at the top).
2. In Netlify: Add new project > Import an existing project > choose the repository > Deploy. Settings are read from `netlify.toml`.

**B. Command line (needs Node.js on a computer)**

    cd snowlight
    npx netlify-cli deploy --prod

Do not rely on drag-and-drop for the shop: I could not confirm that it deploys the payment functions.

## 3. Contact form
In Netlify open your project > Forms > Enable form detection, then deploy again. Messages appear under Forms. Turn on email notifications there. Send yourself a test message.

## 4. Payments (Razorpay)
1. Create a Razorpay account and complete KYC.
2. Payment Capture setting: choose **Automatic Capture** (Account & Settings). Without it, cards will not unlock.
3. In Netlify > Environment variables, add:

| Name | Value |
|---|---|
| `RAZORPAY_KEY_ID` | from Razorpay (start with the test key `rzp_test_...`) |
| `RAZORPAY_KEY_SECRET` | from Razorpay. Never put it in any file |
| `DELIVERY_SECRET` | your own random text, 40+ characters |

4. Redeploy. Make a test payment and check: download image, animated card, share link.
5. Website activation asks for About, Contact, Pricing, Terms, Privacy and Refunds pages plus a sample invoice. Links: `/index.html#about`, `/index.html#contact`, `/shop.html`, `/terms.html`, `/privacy.html`, `/refunds.html`. You must prepare the invoice.
6. After approval replace the test keys with live keys and redeploy. Do one small real payment and refund it.

**Do not launch with test keys:** a test payment unlocks real cards for free.
**Do not change `DELIVERY_SECRET` after selling:** all customer links stop working.

## 5. Custom domain
1. Buy a domain from any registrar.
2. Netlify > Domain management > Add a domain.
3. At your registrar's DNS settings (Netlify shows the exact values):
   - `www`: CNAME to `your-site-name.netlify.app`
   - root (`@`): ALIAS/ANAME to `apex-loadbalancer.netlify.com`, or an A record to `75.2.60.5`
4. Wait up to 24 hours. Then redeploy so `sitemap.xml` uses the new address.
5. Optional: submit `https://yourdomain/sitemap.xml` in Google Search Console.

## What this does not do
- No email or WhatsApp delivery. The buyer downloads and shares the card.
- No database or admin page. Orders are in your Razorpay dashboard (names and message are in the order notes). Contact messages are in Netlify.
- A refund removes access to the online card and share link, not files already downloaded.
- The watermark is a deterrent only. The artwork is in the browser code, so a technical person can make a clean copy without paying. Stopping that needs server-side card rendering.
- No rate limiting, discount codes or GST invoices.
- Cart and "my orders" are stored per browser. Customers should keep their order link.

## Adding a new category (e.g. Birthday)
In `catalog.js` add products with `cat:'birthday'` and `heading:'Happy Birthday'`, then set `live:true` on that category. Also change the preset `MESSAGES`, which are Christmas wishes, and the "Customize" page wording.
<!-- deploy trigger -->
