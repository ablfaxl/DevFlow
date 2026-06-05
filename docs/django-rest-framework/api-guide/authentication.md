---
sidebar_position: 3
---

# Authentication

DRF provides pluggable authentication schemes for securing APIs.

:::info Official docs
[Authentication — django-rest-framework.org](https://www.django-rest-framework.org/api-guide/authentication/)
:::

## Built-in Schemes

| Scheme | Use case |
|--------|----------|
| SessionAuthentication | Browser-based clients |
| TokenAuthentication | Simple token-based auth |
| JWT (via packages) | Stateless API auth |

## Configuration

```python
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.TokenAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticated',
    ],
}
```

## Upstream Links

- [Permissions](https://www.django-rest-framework.org/api-guide/permissions/)
- [Throttling](https://www.django-rest-framework.org/api-guide/throttling/)
