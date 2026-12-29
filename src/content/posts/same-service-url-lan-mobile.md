---
title: "Keeping the Same Service URL on LAN and Mobile Data"
description: "How split-horizon DNS lets my homeserver use the same service URLs inside and outside my home network."
pubDate: 2026-12-29
category: "Self-hosting"
tags: ["dns", "pihole", "cloudflare", "self-hosting"]
---

I wanted my Nextcloud and Navidrome services to use the same URLs whether I was connected to home Wi-Fi or mobile data. I also wanted local file transfers and music streams to stay on the LAN instead of taking the public route unnecessarily.

The solution was split-horizon DNS.

## Two answers for the same hostname

On my LAN, Pi-hole provides local DNS records for the service hostnames. A device using Pi-hole receives a local address and connects directly to the homeserver.

Outside the LAN, public DNS returns the public Cloudflare endpoint. Cloudflare Tunnel then routes the request back to the appropriate service on the server.

The URL stays the same. Only the DNS answer and connection path change.

## The two paths

The basic behavior looks like this:

| Client | DNS answer | Connection path |
| --- | --- | --- |
| LAN client using Pi-hole | Local address | Direct connection to Apache or Navidrome |
| External client | Public Cloudflare endpoint | Cloudflare Tunnel to the homeserver |

Pi-hole only decides which address the client receives. After DNS resolution, the client connects to that address directly.

## Testing both paths

I test the setup in two separate conditions. First, I connect to home Wi-Fi and query the service hostname using the device’s configured resolver. The result should be a LAN address, and the service should still open normally.

Then I switch to mobile data or another external network and query the same hostname again. This time the result should follow the public route. I test both a Nextcloud share and a Navidrome stream because different services can expose different configuration problems.

## Common surprises

If the LAN test returns the public address, the client may not be using Pi-hole. VPNs, private DNS settings, browsers, or cached DNS answers can all change the result.

The important lesson is that split-horizon DNS is not a magic network tunnel. Pi-hole answers the DNS query; it does not carry the application traffic. The address returned by DNS determines where the client connects next.

This setup gives me one set of service URLs without forcing local traffic through the public infrastructure.
