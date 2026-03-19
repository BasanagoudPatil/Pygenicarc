from django.db import models

class Event(models.Model):
    EVENT_TYPES = [
        ('academic', 'Academic'),
        ('sports', 'Sports'),
        ('extracurricular', 'Extracurricular'),
    ]

    title = models.CharField(max_length=200)
    date = models.DateField()
    time = models.CharField(max_length=100)
    location = models.CharField(max_length=200)
    type = models.CharField(max_length=50, choices=EVENT_TYPES)
    description = models.TextField()

    def __str__(self):
        return self.title