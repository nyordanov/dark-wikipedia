# Force Dark Wikipedia

Firefox addon that always sets Wikipedia's own **Appearance → Color** setting to **Dark**, on the desktop and mobile sites, in every language, logged in or out. It adds no custom styling, options or permissions beyond running on `wikipedia.org`.

Pages and skins without Wikipedia's dark mode (such as Vector legacy) are left alone.

## Development

```sh
web-ext run --start-url https://en.wikipedia.org/wiki/Firefox
web-ext lint
web-ext build
```
