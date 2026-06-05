---
sidebar_position: 1
---

# Networking Overview

Debugging network issues from the command line.

## Diagnostic Commands

```bash
ping google.com           # Test connectivity
curl -I https://example.com  # HTTP headers
ss -tlnp                  # Listening ports
netstat -rn               # Routing table
dig example.com           # DNS lookup
traceroute example.com    # Route tracing
```

## Checking Open Ports

```bash
ss -tlnp | grep 3000
lsof -i :3000
```

## Upstream Links

- [man ss](https://man7.org/linux/man-pages/man8/ss.8.html)
- [man curl](https://man7.org/linux/man-pages/man1/curl.1.html)

## Related

- [DevOps — Monitoring](/docs/devops/observability/monitoring)
