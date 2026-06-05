---
sidebar_position: 1
---

# Deployment Overview

Running Django in production requires a WSGI/ASGI server, static file handling, and environment configuration.

:::info Official docs
[Deployment checklist — docs.djangoproject.com](https://docs.djangoproject.com/en/stable/howto/deployment/checklist/)
:::

## Production Checklist

- Set `DEBUG = False`
- Configure `ALLOWED_HOSTS`
- Use environment variables for secrets
- Set up static files with `collectstatic`
- Use PostgreSQL (or your production DB)
- Run behind Gunicorn/uWSGI + Nginx

## Upstream Links

- [WSGI deployment](https://docs.djangoproject.com/en/stable/howto/deployment/wsgi/)
- [ASGI deployment](https://docs.djangoproject.com/en/stable/howto/deployment/asgi/)

## Related

- [DevOps — CI/CD](/docs/devops/cicd/overview)
- [Linux — Shell](/docs/linux/shell/basics)
