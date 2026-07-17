<p align="center"><img width="180" src=".github/assets/logo.svg"></p>

<img src=".github/assets/banner.png" />

# WPUI Frappe App Starter

This standalone React app starter / template demonstrates `@lubusin/wp-frappe-data-store` in a WordPress/FSE-style application shell. It uses WordPress [`DataViews`](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-dataviews/) for resource lists and `DataForm` for record editing. It connects to Frappe CRM and can browse, search, filter, create, edit, bulk-select, and delete its core records. The sample app editor form is metadata-driven and can render labels, types, descriptions, and placeholders from the target DocType metadata.

The connection screen defaults to `https://frappe.localhost` and accepts another Frappe site origin.

## Requirements

- Node.js 18 or newer.
- A running Frappe site with the CRM app installed, reachable at `https://frappe.localhost`.
- A Frappe user with the appropriate DocType permissions.

The left sidebar mirrors Frappe CRM's primary data navigation from Leads through Tasks. It maps to `CRM Lead`, `CRM Deal`, `Contact`, `CRM Organization`, `FCRM Note`, and `CRM Task`. CRM Tasks and Notes expose `reference_doctype` and `reference_docname` so they can be linked to leads, deals, contacts, or organizations.

## Start the app

Install dependencies and start the standalone development server:

```sh
npm install
npm run dev
```

Then open [http://127.0.0.1:5180](http://127.0.0.1:5180).

The sample app intentionally uses port `5180` because the Frappe Local desktop app may already use Vite's default port `5173`.

The Vite development server proxies `/frappe-api/*` to the site selected on the connection screen. This avoids browser CORS restrictions and accepts locally generated HTTPS certificates. The browser never connects directly to the Frappe origin.

## Default Frappe URL

Enter the desired site origin on the connection screen, for example `https://crm.example.test`. The selected origin is stored in browser `sessionStorage` and disappears when the browser session closes.

To change the prefilled fallback, copy the example environment file:

```sh
cp .env.example .env.local
```

Then update the target:

```dotenv
VITE_FRAPPE_TARGET=https://my-frappe-site.localhost
```

Restart `npm run dev` after changing the fallback. Do not add usernames, passwords, API keys, or API secrets to this file.

## Provide credentials

On startup, the sample app validates the saved session or API token. If it is missing or invalid, the resource shell stays hidden and a connection screen requests the Frappe site URL and credentials. The connection screen supports two authentication methods.

### Password session

1. Enter the Frappe site URL.
2. Select **Password**.
3. Enter the Frappe username, such as `Administrator`.
4. Enter the user's password and select **Connect**.

The password is sent once to Frappe's standard `/api/method/login` endpoint. It is not written to local storage or session storage. Frappe returns an HTTP-only session cookie, which the browser sends through the development proxy on later requests.

Use this option when developing locally with an interactive Frappe account.

### API token

First create an API key and secret in Frappe:

1. Sign in to the Frappe Desk.
2. Open the **User** record that the sample app should use.
3. Find the **API Access** section.
4. Select **Generate Keys**.
5. Copy the API key and the generated API secret. Frappe normally shows the secret only once.

Then return to the sample app:

1. Enter the Frappe site URL.
2. Select **API token**.
3. Paste the API key and API secret.
4. Select **Connect**.

The sample app sends the standard Frappe header:

```text
Authorization: token API_KEY:API_SECRET
```

The combined token is stored only in browser `sessionStorage`. It disappears when the browser session is closed. Select **Disconnect** in the header connection dialog to remove it immediately and log out any password session.

Do not commit API credentials to this repository or expose a privileged token in a production browser bundle.

## Required Frappe permissions

Authentication does not bypass Frappe permissions. The selected user needs these permissions for each DocType they use:

- **Read** to display records.
- **Create** to add records.
- **Write** to edit records.
- **Delete** to delete records.

Grant these through the normal Frappe Role Permission Manager and assign the relevant CRM roles to the user. A user may be able to browse Leads while receiving a permission error for Tasks if their CRM permissions differ.

## Using the sample app

- Choose a DocType from the left sidebar.
- Use the DataViews toolbar to search, filter, sort, paginate, change columns, or switch between table, list, and grid layouts.
- Form fields display descriptions and placeholders from the selected DocType's metadata when available.
- Select **Add _DocType_** to create a record.
- Use a row's action menu to edit or delete it.
- Select several rows to perform bulk deletion.
- Select **Refresh** after making changes outside the sample app.

The sample app requests at most 100 records per DocType and then applies DataViews filtering, sorting, and pagination in the browser. It is intended as a development example, not as an unbounded production listing.

## Production note

The Vite proxy exists only during local development. A production WordPress integration should proxy Frappe requests through a same-origin, authenticated WordPress REST endpoint and keep Frappe API secrets on the server. The datastore's injectable `request` function supports that arrangement.

## Cloudflare Pages live demo deployment

To host a standalone live demo of this app on [Cloudflare Pages](https://pages.cloudflare.com/), the repository includes two pre-configured deployment files:

- [`public/_redirects`](./public/_redirects): Copied to `dist/_redirects` during `npm run build`. Explicitly passes through `/assets/*` and static assets before applying the SPA routing fallback (`/* / 200`) so stylesheet and script requests are never served with `index.html` (`text/html`).
- [`public/_routes.json`](./public/_routes.json): Copied to `dist/_routes.json` during `npm run build`. Ensures Cloudflare Pages edge functions only invoke on `/frappe-api/*` and exclude `/assets/*`.
- [`functions/frappe-api/[[path]].ts`](./functions/frappe-api/[[path]].ts): A Cloudflare Pages Function edge proxy that automatically deploys on Cloudflare V8 Workers. Because the local `vite dev` proxy is not available when serving static production files, this edge function intercepts any `/frappe-api/*` requests, reads the `X-Frappe-Site-URL` origin header (or `FRAPPE_TARGET` environment variable), proxies the API request directly to the target Frappe server without CORS restrictions, and rewrites session `Set-Cookie` headers for your Cloudflare domain (`*.pages.dev` or custom domain).

### Cloudflare Pages Setup Steps

1. In the **Cloudflare Dashboard**, navigate to **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
2. Select your repository and configure the build settings for `wpui-frappe-app-starter`:
   - **Framework preset**: `Vite`
   - **Root directory**: `wpui-frappe-app-starter`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. *(Optional)* In **Environment variables**, set `FRAPPE_TARGET` to your default fallback Frappe CRM origin (e.g., `https://demo-crm.example.com`).
4. Select **Save and Deploy**. Once live, `functions/frappe-api/[[path]].ts` will handle all Frappe API communication securely at the edge.

## Troubleshooting

### “PermissionError” or “Insufficient Permission”

The request reached Frappe, but the current user cannot read or modify that DocType. Connect with another account or update the user's roles and DocType permissions.

### Requests still run as Guest

- Open connection settings and sign in again.
- Confirm that `npm run dev` is running; the session-cookie flow depends on the Vite proxy.
- If using an API token, confirm that both values belong to the same enabled Frappe user.
- Select **Disconnect**, then reconnect using one authentication method.

### A CRM DocType does not exist

Confirm that the Frappe CRM app is installed and migrated on the target site. The definitions in [`src/doctypes.ts`](./src/doctypes.ts) follow CRM's native DocType names rather than ERPNext's legacy CRM records.

### The Frappe site URL does not work

Return to Connection settings and enter the complete site origin, including `http://` or `https://` and any port. Do not include a path, query, credentials, or fragment.

## Validate a change

Validate the app from the repository root:

```sh
npm run typecheck
npm test
npm run build
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and feature requests, please use the GitHub issue tracker.

## Meet Your Artisans

[LUBUS](https://lubus.in/?utm_source=github&utm_medium=open-source&utm_campaign=wpui-frappe-app-starter) is a web design agency based in Mumbai.

<a href="https://cal.com/lubus">
<img src="https://raw.githubusercontent.com/lubusIN/.github/refs/heads/main/profile/banner.png" />
</a>

## License

WPUI Frappe App Starter is open-sourced licensed under the [MIT License](LICENSE).