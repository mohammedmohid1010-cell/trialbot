# Firebase setup (accounts, Google sign-in & admin panel)

The login, `/account` dashboard and `/admin` panel run on **Firebase Auth (Google)** +
**Firestore**. Until you complete these steps, the rest of the site works fine and the login page
shows a "not configured" notice.

> ⏱️ ~10 minutes. You'll need a Google account.

## 1. Create a Firebase project
1. Go to <https://console.firebase.google.com> → **Add project** → name it (e.g. `techstop`).
2. Google Analytics is optional — you can skip it.

## 2. Add a Web app & copy the config
1. In the project, click the **`</>`** (Web) icon → register an app (any nickname).
2. Firebase shows a `firebaseConfig` object. Copy these values into a new file
   **`.env.local`** in the project root (copy `.env.local.example` as a starting point):

```
NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=techstop.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=techstop
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=techstop.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
NEXT_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:abc123
NEXT_PUBLIC_ADMIN_EMAILS=mohammedmohid1010@gmail.com
```

## 3. Enable Google sign-in
1. **Build → Authentication → Get started**.
2. **Sign-in method** tab → enable **Google** → pick a support email → **Save**.
3. Under **Authentication → Settings → Authorized domains**, make sure these are listed
   (add your live domain):
   - `localhost`
   - your Netlify domain, e.g. `your-site.netlify.app` (and your custom domain if any)

## 4. Create the database
1. **Build → Firestore Database → Create database** → **Production mode** → choose a region.

## 5. Apply the Firestore security rules
1. Firestore → **Rules** tab.
2. Paste the contents of [`firestore.rules`](./firestore.rules) → **Publish**.
3. The admin email inside the rules **must match** `NEXT_PUBLIC_ADMIN_EMAILS`. To add more admins,
   edit both places.

## 5b. Enable Storage (for payment receipts)
1. **Build → Storage → Get started** (accept the default bucket).
2. Storage → **Rules** tab → paste the contents of [`storage.rules`](./storage.rules) → **Publish**.
3. Same admin-email rule applies — keep it in sync.
> If your Firebase plan doesn't allow Storage, receipt upload is skipped gracefully — customers can
> still attach the receipt directly in the WhatsApp chat that opens.

## 5c. Fill in your real values (in code)
- **Bank transfer details** → `src/data/site.js` → `bankDetails` (shown on the renew/subscribe screen).
- **3 / 6 / 12-month prices** → `src/data/plans.js` → each plan's `durations`.
- **Xtream server URLs** (for "link existing subscription") are already set in `src/data/site.js`
  → `xtreamServers` (`bronze` = `http://techstop.online:8080`, `gold` = `http://cf.techstop.me`).

## 6. Run it
```bash
npm install      # pulls in the firebase package
npm run dev
```
- Visit `/login` → **Continue with Google**.
- Sign in with your **admin** email → you'll be routed to **`/admin`**.
- Sign in with any other Google account → that user lands on **`/account`**.

## 7. Push a subscription (the admin flow)
1. Customer signs in (creating their account) and places an order via checkout/WhatsApp.
2. You open **`/admin`**, pick the user, fill in **plan, Xtream username, password, server/M3U URL,
   expiry date, status**, and click **Push to User's Dashboard**.
3. The customer instantly sees it on their **`/account`** page (with copy buttons).

## 8. Deploy on Netlify
- Add every `NEXT_PUBLIC_*` key from your `.env.local` under
  **Site settings → Environment variables**, then trigger a redeploy.
- Add the Netlify domain to Firebase **Authorized domains** (step 3).

### Data model (for reference)
`users/{uid}`:
```
{ uid, email, displayName, photoURL, username, role: "user"|"admin", createdAt,
  subscription: {
    plan, status: "pending"|"active"|"expired",
    xtreamUsername, password, portalUrl, m3uUrl,
    expiryDate, connections, notes, source, updatedAt, updatedBy
  }
}
```

`renewalRequests/{id}` (created when a customer submits a bank-transfer renewal/subscribe):
```
{ uid, email, accountUsername, name, type: "renew"|"new",
  planId, plan, months, amountAed, receiptUrl, status: "pending"|"done", createdAt }
```
