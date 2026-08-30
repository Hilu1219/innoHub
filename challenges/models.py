from django.db import models
from django.utils import timezone
from users.models import User

class Challenge(models.Model):
    CATEGORY_CHOICES = (
        ('tech', 'Technology'),
        ('health', 'Healthcare'),
        ('education', 'Education'),
        ('finance', 'Finance'),
        ('sustainability', 'Sustainability'),
        ('agriculture', 'Agriculture'),
        ('ai', 'Artificial Intelligence'),
        ('other', 'Other'),
    )
    
    startup = models.ForeignKey(User, on_delete=models.CASCADE, related_name='challenges')
    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    reward = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    deadline = models.DateTimeField()
    is_active = models.BooleanField(default=True)
    views = models.IntegerField(default=0)
    
    def __str__(self):
        return self.title
    
    def is_expired(self):
        return timezone.now() > self.deadline


class Solution(models.Model):
    challenge = models.ForeignKey(Challenge, on_delete=models.CASCADE, related_name='solutions')
    innovator = models.ForeignKey(User, on_delete=models.CASCADE, related_name='solutions')
    title = models.CharField(max_length=200)
    description = models.TextField()
    file = models.FileField(upload_to='solutions/', blank=True, null=True)
    is_approved = models.BooleanField(default=False)
    is_selected = models.BooleanField(default=False)  # ✅ ADD THIS
    views = models.IntegerField(default=0)
    submitted_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.title} - {self.innovator.username}"
    
    def average_rating(self):
        ratings = self.ratings.all()
        if ratings:
            return sum(r.score for r in ratings) / len(ratings)
        return 0


class Rating(models.Model):
    solution = models.ForeignKey(Solution, on_delete=models.CASCADE, related_name='ratings')
    mentor = models.ForeignKey(User, on_delete=models.CASCADE)
    score = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    feedback = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        unique_together = ['solution', 'mentor']
    
    def __str__(self):
        return f"{self.mentor.username} - {self.solution.title}: {self.score}"


class Collaboration(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('completed', 'Completed'),
        ('rejected', 'Rejected'),
    )
    
    challenge = models.ForeignKey(Challenge, on_delete=models.CASCADE)
    innovator = models.ForeignKey(User, on_delete=models.CASCADE, related_name='collaborations')
    startup = models.ForeignKey(User, on_delete=models.CASCADE, related_name='collaborations_received')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.innovator.username} - {self.challenge.title}"