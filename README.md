<p align="center"><img height="50" src=".github/assets/logo.svg"></p>

<img src=".github/assets/banner.png" />

[![Getting Started](https://img.shields.io/badge/Documentation-000?style=for-the-badge&logo=googledocs&logoColor=fff)](https://wp-frappe-data.lubus.in/guide/starter-templates) [![App Demo](https://img.shields.io/badge/App%20Demo-3858e9?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZT0iI0ZGRiI+CiAgPHBhdGggc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBkPSJNOSAxNy4yNXYxLjAwN2EzIDMgMCAwIDEtLjg3OSAyLjEyMkw3LjUgMjFoOWwtLjYyMS0uNjIxQTMgMyAwIDAgMSAxNSAxOC4yNTdWMTcuMjVtNi0xMlYxNWEyLjI1IDIuMjUgMCAwIDEtMi4yNSAyLjI1SDUuMjVBMi4yNSAyLjI1IDAgMCAxIDMgMTVWNS4yNW0xOCAwQTIuMjUgMi4yNSAwIDAgMCAxOC43NSAzSDUuMjVBMi4yNSAyLjI1IDAgMCAwIDMgNS4yNW0xOCAwVjEyYTIuMjUgMi4yNSAwIDAgMS0yLjI1IDIuMjVINS4yNUEyLjI1IDIuMjUgMCAwIDEgMyAxMlY1LjI1IiAvPgo8L3N2Zz4K&logoSize=auto&logoColor=fff)](https://wpui-frappe-app.lubus.in/)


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

## Support

This is an open-source project built and maintained by [LUBUS](https://lubus.in) in our own time alongside client work. We respond when we can, and clear, reproducible reports get the fastest answers.

* **Community Help:** Have a question, hit a bug, or want to suggest a feature? [Open an issue](../../issues) or [start a discussion](../../discussions) and we’ll point you in the right direction.
* **Commercial Support:** Need dedicated assistance, custom development, or priority support for your organization? [Book a call](https://book.lubus.in/).
* **Sponsor:** This project stays open and free. If it saves you time or powers your work, [sponsoring on GitHub](https://github.com/sponsors/lubusIN) buys us more time to ship improvements, fix issues faster, and share more tools with the community.

## Contributing

Contributions are welcome!

* **Guidelines:** Review our [Contributing Guidelines](https://github.com/lubusIN/.github/blob/main/CONTRIBUTING.md) before getting started.
* **Security:** Found a vulnerability? Please follow our [Security Policy](https://github.com/lubusIN/.github/blob/main/SECURITY.md) instead of opening a public issue.

## Meet Your Artisans

[LUBUS](https://lubus.in/?utm_source=github&utm_medium=open-source&utm_campaign=wpui-frappe-app-starter) is a web design agency based in Mumbai.

<a href="https://book.lubus.in/">
<img src="https://raw.githubusercontent.com/lubusIN/.github/refs/heads/main/profile/banner.png" />
</a>

## License

WPUI Frappe App Starter is open-sourced licensed under the [MIT License](LICENSE).
