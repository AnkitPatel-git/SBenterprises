# PM2 deployment

Run the static SB Enterprises export with [PM2](https://pm2.keymetrics.io/). PM2 keeps a static file server alive for the `out/` folder. This site uses `output: "export"`, so production does not run `next start`.

## Environment

Copy the sample file, then edit values if needed:

```bash
cp .env.example .env
```

Sample values:

```env
PM2_APP_NAME=sbenterprises
NODE_ENV=production
PORT=3017
```

Use a unique `PM2_APP_NAME` and `PORT` if more than one site runs on the same server. The default port is `3017` so it does not collide with `npm run dev` on `3000`.

## Commands

From the project root:

```bash
npm install
npm run pm2:start     # builds out/, then starts PM2
npm run pm2:stop
npm run pm2:restart   # builds out/, then restarts
npx pm2 logs sbenterprises
npx pm2 status
npx pm2 save
```

`pm2:start` and `pm2:restart` run `npm run build` first, then serve `out/`. The production build uses Webpack (`next build --webpack`) because Turbopack needs Next.js native SWC bindings. Those bindings fail on Linux hosts with glibc older than 2.29.

After code changes: `npm run pm2:restart`.

## Config summary

| Setting | Source |
|--------|--------|
| App name | `PM2_APP_NAME` in `.env` (default `sbenterprises`) |
| Command | `serve out --listen $PORT` |
| `PORT` | `.env` (default `3017`) |
| `NODE_ENV` | `.env` (default `production`) |
| Max memory restart | `300M` |
| Logs | `~/.pm2/logs/<PM2_APP_NAME>-{out,error}.log` |

## Optional: persist across reboots

```bash
npx pm2 save
npx pm2 startup
```

Follow the printed instructions so PM2 respawns the saved process list on boot.
