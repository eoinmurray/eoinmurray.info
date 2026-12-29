# eoinmurray.info

[Personal site](https://eoinmurray.info/) built with [Demolab](https://demolab.eoinmurray.info/).
The homepage template lives in `homepage/`. Register works in `demolab.yaml`.

## Development

Use the Demolab revision pinned in [the Pages workflow](.github/workflows/pages.yml)
in a local `.demolab/` checkout. Run these commands from the site root with uv.

```sh
uv run --locked --project .demolab/publishing .demolab/publishing/serve.py dev --config "$PWD/demolab.yaml" --port 3007
uv run --locked --project .demolab/publishing .demolab/publishing/build.py --config "$PWD/demolab.yaml"
```

## Deployment

Pushes to `main` and manual runs on `main` test the publisher and deploy
`.build/site/` to GitHub Pages. Only works marked `publish: true` appear on the site.
