from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from users.models import User

def home(request):
    context = {
        'total_users': User.objects.count(),
        'total_challenges': 0,
        'total_solutions': 0,
        'recent_challenges': [],
    }
    return render(request, 'core/home.html', context)

@login_required
def dashboard(request):
    context = {
        'user': request.user,
        'total_users': User.objects.count(),
        'total_challenges': 0,
        'total_solutions': 0,
    }
    return render(request, 'core/dashboard.html', context)

def about(request):
    return render(request, 'core/about.html')

def contact(request):
    return render(request, 'core/contact.html')

# ✅ Add these if you want the invite feature
@login_required
def invite_mentor(request):
    mentors = User.objects.filter(role='mentor')
    return render(request, 'core/invite_mentor.html', {'mentors': mentors})

@login_required
def send_invite(request, mentor_id):
    mentor = get_object_or_404(User, id=mentor_id)
    messages.success(request, f'✅ Invitation sent to {mentor.username}!')
    return redirect('core:dashboard')