---
title: "Turning an Android Phone into a Homeserver"
description: "How I repurposed a Redmi 10C to run file sharing, DNS filtering, music streaming, and monitoring on Debian ARM64."
pubDate: 2026-12-24
category: "Projects"
tags: ["android", "linux", "self-hosting", "debian"]
---

Most people see an old Android phone as a device that has reached the end of its useful life. I saw a small ARM computer with a screen, battery, storage, and very low power consumption.

So I repurposed a Redmi 10C as a homeserver running Debian 13 on ARM64.

<figure class="article-image-right">
  <img src="/blog/images/android-homeserver.jpg" alt="The Redmi 10C running as a homeserver" />
  <figcaption>The Redmi 10C running as a homeserver</figcaption>
</figure>

## What it does

The server hosts several services that I use around the house:

- **Nextcloud** for file hosting and public shares
- **Pi-hole** for network-wide DNS filtering
- **Navidrome** for streaming my music library
- A monitoring dashboard for service health, storage, memory, temperature, and power state
- Encrypted off-device backups sent to MEGA with rclone

The goal was not to build the most powerful server possible. It was to build something useful, quiet, inexpensive, and easy to understand.

## The architecture

Remote access to Nextcloud and Navidrome goes through a Cloudflare Tunnel. Apache and PHP-FPM serve Nextcloud, while MariaDB stores its application data and Redis provides caching.

Inside the LAN, Pi-hole provides split-horizon DNS. That means devices on my home network resolve the service hostnames to local addresses and connect directly, while external clients use the public Cloudflare route.

This lets me keep the same URLs whether I am connected to home Wi-Fi or using mobile data, while keeping local transfers on the LAN whenever possible.

## Architecture

<div class="mermaid">
flowchart LR
    Remote[Remote file and music clients] --> Tunnel[Cloudflare Tunnel]
    Tunnel --> Apache[Apache]
    Tunnel --> Navidrome[Navidrome]
    Apache --> PHP[PHP-FPM / Nextcloud]
    PHP --> DB[(MariaDB)]
    PHP --> Cache[(Redis)]
    Local[LAN clients] -. DNS queries .-> PiHole[Pi-hole]
    Local --> Apache
    Local --> Navidrome
</div>

The main services are connected like this:

| Component          | Role                                                       |
| ------------------ | ---------------------------------------------------------- |
| Redmi 10C          | ARM64 phone running Debian 13                              |
| Nextcloud          | File hosting and public shares                             |
| Cloudflare Tunnel  | Routes remote traffic to the server                        |
| Apache and PHP-FPM | Serve and run Nextcloud                                    |
| MariaDB and Redis  | Store application data and provide caching                 |
| Pi-hole            | Filter LAN DNS queries and resolve local service addresses |
| Navidrome          | Index and stream the music library                         |

## Monitoring matters

Running multiple services on a phone makes resource visibility important. The dashboard tracks:

- CPU load and temperature
- RAM and ZRAM usage
- Internal and microSD storage
- Uptime and service status
- MariaDB and Redis activity
- Battery temperature, voltage, health, and charging state

These measurements help me tell the difference between a failed service and a host-wide resource problem. If a public share stops working, I can check the local application first and then trace the request through Apache, PHP-FPM, and the tunnel.

## Power management

The phone stays connected to USB power, but I do not want it charging continuously. Battery Guard uses a 60% lower threshold and an 80% upper threshold, with the dashboard showing the current charging and USB bypass state.

The exact charging controls depend on the device and kernel, so this part required testing rather than assuming that every Android phone exposes the same controls.

## What I learned

The hardest part was not installing individual services. It was making the whole system reliable: storage mounts need to be available before services start, permissions need to be correct, and a public share can depend on several layers working together.

That is why the recovery plan includes more than just copying files. It covers the Nextcloud database, configuration, and data, along with Pi-hole settings, Navidrome state, media, and protected startup configuration. A restore is only successful when a file share, DNS query, music track, and dashboard all work again.

## A small computer with a useful second life

This homeserver is still a personal experiment, but it has become dependable infrastructure for me. It gives an old phone a second life and has taught me more about Linux, networking, storage, monitoring, and recovery than a collection of tutorials could have done on their own.

You can see the project details and architecture on [GitHub](https://github.com/mahfujarr/android-homeserver).
