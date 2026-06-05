---
sidebar_position: 2
---

# Views & ViewSets

DRF views handle API requests and return structured responses.

:::info Official docs
[Views — django-rest-framework.org](https://www.django-rest-framework.org/api-guide/views/)
:::

## APIView

```python
from rest_framework.views import APIView
from rest_framework.response import Response

class HelloView(APIView):
    def get(self, request):
        return Response({'message': 'Hello, DevFlow!'})
```

## ModelViewSet

```python
from rest_framework import viewsets
from .models import Article
from .serializers import ArticleSerializer

class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.all()
    serializer_class = ArticleSerializer
```

## Upstream Links

- [ViewSets](https://www.django-rest-framework.org/api-guide/viewsets/)
- [Generic views](https://www.django-rest-framework.org/api-guide/generic-views/)
