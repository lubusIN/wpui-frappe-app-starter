<p align="center"><img height="50" src=".github/assets/logo.svg"></p>

<img src=".github/assets/banner.png" />

# WPUI Frappe App Starter

This standalone React app starter demonstrates `@lubusin/wp-frappe-data-store` in a WordPress page shell. It uses WordPress [`DataViews`](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-dataviews/) for resource lists and `DataForm` for record editing. It connects to Frappe CRM and can browse, search, filter, create, edit, bulk-select, and delete its core records.

> [!CAUTION]
> Project is currently under active development.

## Quickstart

### Prerequisites

- Node.js 18 or newer
- A running Frappe site with the CRM app installed, reachable at `https://frappe.localhost` (or another origin)
- A Frappe user with appropriate CRM DocType permissions (Read, Write, Create, Delete)

### Build & Run

From the root directory:

```bash
# Install workspace dependencies
npm install

# Start the standalone Vite development server
npm run dev
```

Then open [http://127.0.0.1:5180](http://127.0.0.1:5180) in your browser.

**Connecting to Frappe**: On startup, enter your Frappe site URL (defaults to `https://frappe.localhost`) and authenticate using either your **Frappe Password** or an **API Token**. Credentials are sent securely to Frappe and are never persisted in local storage.

## Advanced Configuration & Deployment

This starter app includes several advanced configurations and deployment setups. Please refer to the **[Starter Templates Documentation](https://wp-frappe-data.lubus.in/guide/starter-templates)** for detailed guides on:

- **Authentication Options** (Password session vs API Token)
- **Changing the Default Frappe URL** (`VITE_FRAPPE_TARGET`)
- **Required Frappe Permissions**
- **Cloudflare Pages Edge Deployment** (Live demo hosting via Vite + Cloudflare functions)
- **Troubleshooting** (Permission errors, Guest connections, etc.)

## Development Commands

```bash
npm run dev         # Start local dev server
npm run build       # Build production bundle to dist/
npm run typecheck   # Run strict TypeScript checks
npm test            # Run Vitest unit tests
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and feature requests, please use the GitHub issue tracker.

## Meet Your Artisans

[LUBUS](https://lubus.in/?utm_source=github&utm_medium=open-source&utm_campaign=wpui-frappe-app-starter) is a web design agency based in Mumbai.

<a href="https://book.lubus.in/">
<img src="https://raw.githubusercontent.com/lubusIN/.github/refs/heads/main/profile/banner.png" />
</a>

## License

WPUI Frappe App Starter is open-sourced licensed under the [MIT License](LICENSE).