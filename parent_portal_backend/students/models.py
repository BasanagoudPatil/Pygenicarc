from django.db import models
from accounts.models import Parent

class Student(models.Model):
    name = models.CharField(max_length=100)
    student_class = models.CharField(max_length=50)
    section = models.CharField(max_length=10)

    def __str__(self):
        return self.name