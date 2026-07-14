from django.contrib import admin
from .models import Challenge, Solution, Rating, Collaboration

@admin.register(Challenge)
class ChallengeAdmin(admin.ModelAdmin):
    list_display = ('title', 'startup', 'category', 'created_at', 'deadline', 'is_active')
    list_filter = ('category', 'is_active')
    search_fields = ('title', 'description')

@admin.register(Solution)
class SolutionAdmin(admin.ModelAdmin):
    list_display = ('title', 'challenge', 'innovator', 'submitted_at', 'is_approved')
    list_filter = ('is_approved',)

@admin.register(Rating)
class RatingAdmin(admin.ModelAdmin):
    list_display = ('solution', 'mentor', 'score', 'created_at')
    list_filter = ('score',)

@admin.register(Collaboration)
class CollaborationAdmin(admin.ModelAdmin):
    list_display = ('challenge', 'innovator', 'startup', 'status', 'created_at')
    list_filter = ('status',)