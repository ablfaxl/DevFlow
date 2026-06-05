---
sidebar_position: 1
---

# Docker

Docker packages applications and dependencies into portable containers.

:::info Official docs
[Docker Docs](https://docs.docker.com/get-started/)
:::

## Dockerfile Example

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

## Essential Commands

```bash
docker build -t myapp .
docker run -p 3000:3000 myapp
docker ps
docker logs <container-id>
```

## Upstream Links

- [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
- [Docker Compose](https://docs.docker.com/compose/)
