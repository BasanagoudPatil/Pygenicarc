from django.shortcuts import render

# Create your views here.
import pandas as pd
import random
import string

from django.core.mail import send_mail
from django.contrib.auth.models import User
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Parent
from students.models import Student


def generate_password():
    return ''.join(random.choices(string.ascii_letters + string.digits, k=8))


@api_view(['POST'])
def upload_parents_excel(request):
    file = request.FILES.get('file')

    if not file:
        return Response({"error": "No file uploaded"})

    df = pd.read_excel(file)

    created_users = []

    for _, row in df.iterrows():
        email = row['Parent Email']
        student_name = row['Student Name']
        student_class = row['Class']
        section = row['Section']

        # Check if user already exists
        user, created = User.objects.get_or_create(
            username=email,
            defaults={"email": email}
        )

        if created:
            password = generate_password()
            user.set_password(password)
            user.save()

            # 🔥 SEND EMAIL
            send_mail(
                subject="Parent Portal Login Credentials",
                message=f"""
                 Hello,

Your Parent Portal account has been created.

Username: {email}
Password: {password}

Please login and change your password.

Thank you.
""",
                from_email="basanagoudp329@gmail.com",
                recipient_list=[email],
                fail_silently=True,
    )

        else:
            password = None  # already exists

        # Create parent if not exists
        parent, _ = Parent.objects.get_or_create(user=user)

        # Create student
        Student.objects.create(
            name=student_name,
            student_class=student_class,
            section=section,
            parent=parent
        )

        created_users.append({
            "email": email,
            "password": password
        })

    return Response({
        "message": "Upload successful",
        "users": created_users
    })