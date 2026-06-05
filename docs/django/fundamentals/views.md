---
sidebar_position: 2
---

# Views

Views handle web requests and return responses.

:::info Official docs
[Writing Views — docs.djangoproject.com](https://docs.djangoproject.com/en/stable/topics/http/views/)
:::

## Function-Based View

```python
from django.http import HttpResponse

def index(request):
    return HttpResponse("Hello, DevFlow!")
```

## Class-Based View

```python
from django.views.generic import ListView
from .models import Article

class ArticleList(ListView):
    model = Article
    template_name = 'articles/list.html'
```

## Upstream Links

- [Class-based views](https://docs.djangoproject.com/en/stable/topics/class-based-views/)
