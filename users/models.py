from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    ROLE_CHOICES = (
        ('startup', 'Startup Company'),
        ('innovator', 'Innovator'),
        ('mentor', 'Mentor/Expert'),
    )
    
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='innovator')
    bio = models.TextField(blank=True, null=True)
    company_name = models.CharField(max_length=100, blank=True, null=True)
    profile_pic = models.ImageField(upload_to='profiles/', blank=True, null=True)
    phone = models.CharField(max_length=15, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"
    
    def is_startup(self):
        return self.role == 'startup'
    
    def is_innovator(self):
        return self.role == 'innovator'
    
    def is_mentor(self):
        return self.role == 'mentor'