---
sidebar_position: 1
---

# Models

Django models define your data structure and database schema.

:::info Official docs
[Models — docs.djangoproject.com](https://docs.djangoproject.com/en/stable/topics/db/models/)
:::

## Defining a Model

```python
from django.db import models

class Article(models.Model):
    title = models.CharField(max_length=200)
    body = models.TextField()
    published = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
```

## Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

## Upstream Links

- [Model field reference](https://docs.djangoproject.com/en/stable/ref/models/fields/)
- [Making queries](https://docs.djangoproject.com/en/stable/topics/db/queries/)
