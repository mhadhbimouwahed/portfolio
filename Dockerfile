# --- Build Caddy with the DuckDNS DNS plugin (needed for DNS-challenge certificates) ---
FROM caddy:2-builder AS builder
RUN xcaddy build --with github.com/caddy-dns/duckdns

# --- Final image ---
FROM caddy:2
COPY --from=builder /usr/bin/caddy /usr/bin/caddy
COPY Caddyfile /etc/caddy/Caddyfile
COPY sites/ /srv/
