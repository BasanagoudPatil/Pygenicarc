"""
URL configuration for parent_portal_backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))


    path('api/login/', TokenObtainPairView.as_view(), name='login'),
 path('api/token/refresh/', TokenRefreshView.as_view()),
"""
from django.contrib import admin
from django.urls import path,include
from rest_framework.routers import DefaultRouter
from students.views import StudentViewSet
from events.views import EventViewSet
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView



router = DefaultRouter()
router.register(r'students', StudentViewSet)
router.register(r'events', EventViewSet)


urlpatterns = [
 path('admin/', admin.site.urls),

 # existing APIs
 path('api/', include(router.urls)),

 # 🔥 ADD THIS LINE
 path('api/accounts/', include('accounts.urls')),

 # login
 path('api/login/', TokenObtainPairView.as_view(), name='login'),
 path('api/token/refresh/', TokenRefreshView.as_view()),
]