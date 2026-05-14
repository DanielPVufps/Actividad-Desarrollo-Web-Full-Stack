from django.contrib import admin
from django.urls import path, include
from django.views.generic.base import RedirectView

from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularSwaggerView,
    SpectacularRedocView
)

urlpatterns = [

    path(
        '',
        RedirectView.as_view(
            url='/api/docs/',
            permanent=False
        ),
        name='home'
    ),

    path('admin/', admin.site.urls),

    path('api/', include('academy.urls')),

    # API Schema
    path(
        'api/schema/',
        SpectacularAPIView.as_view(),
        name='schema'
    ),

    # Swagger UI
    path(
        'api/docs/',
        SpectacularSwaggerView.as_view(url_name='schema'),
        name='swagger-ui'
    ),

    # Redoc
    path(
        'api/redoc/',
        SpectacularRedocView.as_view(url_name='schema'),
        name='redoc'
    ),
]