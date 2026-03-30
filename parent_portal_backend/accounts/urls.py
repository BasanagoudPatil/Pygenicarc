from django.urls import path
from .views import upload_parents_excel

urlpatterns = [
    path('upload-excel/', upload_parents_excel),
]