---
sidebar_position: 1
---

# Serializers

Serializers convert complex data (models, querysets) to native Python types renderable as JSON.

:::info Official docs
[Serializers — django-rest-framework.org](https://www.django-rest-framework.org/api-guide/serializers/)
:::

## ModelSerializer

```python
from rest_framework import serializers
from .models import Article

class ArticleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = ['id', 'title', 'body', 'published']
```

## Validation

```python
class ArticleSerializer(serializers.ModelSerializer):
    def validate_title(self, value):
        if len(value) < 5:
            raise serializers.ValidationError("Title too short.")
        return value
```

## Upstream Links

- [Serializer fields](https://www.django-rest-framework.org/api-guide/fields/)
- [Serializer relations](https://www.django-rest-framework.org/api-guide/relations/)
