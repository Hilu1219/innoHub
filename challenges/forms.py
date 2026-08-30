from django import forms
from .models import Challenge, Solution, Rating

class ChallengeForm(forms.ModelForm):
    class Meta:
        model = Challenge
        fields = ['title', 'description', 'category', 'reward', 'deadline']
        widgets = {
            'deadline': forms.DateTimeInput(attrs={'type': 'datetime-local'}),
            'description': forms.Textarea(attrs={'rows': 5, 'placeholder': 'Describe your challenge in detail...'}),
            'title': forms.TextInput(attrs={'placeholder': 'Enter a clear, concise title'}),
        }


class SolutionForm(forms.ModelForm):
    class Meta:
        model = Solution
        fields = ['title', 'description', 'file']
        widgets = {
            'description': forms.Textarea(attrs={'rows': 5, 'placeholder': 'Describe your solution in detail...'}),
            'title': forms.TextInput(attrs={'placeholder': 'Enter a clear title for your solution'}),
        }


class RatingForm(forms.ModelForm):
    class Meta:
        model = Rating
        fields = ['score', 'feedback']
        widgets = {
            'feedback': forms.Textarea(attrs={'rows': 3, 'placeholder': 'Provide constructive feedback...'}),
        }