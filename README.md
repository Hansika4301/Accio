# Krikbuzz Live
Node 24, Express, ws, SQLite (built in), vanilla JS client, Groq LLM.

## Run
    npm install
    GROQ_API_KEY=... SECRET=long-random-string ADMIN_EMAIL=you@x.com ADMIN_PASSWORD=... npm start
    npm test
Open http://localhost:3000. Without a key it runs with template commentary, rule-based Q&A and a word-list filter.

## Deploy
Any host with WebSockets and one instance (build `npm install`, start `npm start`). Set the variables above, NODE_VERSION=24, and point DB_PATH at a persistent disk, or data is lost on restart.

## Walkthrough answers
**Missed balls:** every ball has an increasing seq. The client reconnects with `since=<last seq>`; the server replays from SQLite and subscribes the socket in one synchronous step, so nothing slips between or arrives out of order.

**No invented stats:** for Ask, the LLM only picks an intent; SQL produces every number and unknown questions are refused. Commentary containing a number not in the ball data is replaced by a template.

**At 100,000 fans:** the single process breaks first (fan-out loop, memory, open sockets). Next: several WebSocket instances behind a load balancer with Redis pub/sub, one separate simulator, Postgres, and Redis for rate limits and the leaderboard.

## Limits
Not built: Redis scaling (G1), server push notifications (wicket alerts work only while the page is open). Free LLM rate limits are far below one call per ball all day, so commentary falls back to templates when exceeded.
