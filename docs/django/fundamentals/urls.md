---
sidebar_position: 3
---

# URL Configuration

URL patterns map routes to views.

:::info Official docs
[URL dispatcher — docs.djangoproject.com](https://docs.djangoproject.com/en/stable/topics/http/urls/)
:::

## urlpatterns

```python
from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('articles/<int:pk>/', views.detail, name='article-detail'),
]
```

## Including Other URLconfs

```python
from django.urls import include, path

urlpatterns = [
    path('blog/', include('blog.urls')),
]
```

## Upstream Links

- [Path converters](https://docs.djangoproject.com/en/stable/topics/http/urls/#path-converters)
