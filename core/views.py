from django.shortcuts import render
from django.contrib.auth.decorators import login_required

def home(request):
    context = {
        'total_challenges': 0,
        'total_solutions': 0,
        'total_users': 0,
        'recent_challenges': [],
    }
    return render(request, 'core/home.html', context)

@login_required
def dashboard(request):
    context = {
        'user': request.user,
        'total_challenges': 0,
        'total_solutions': 0,
        'total_users': 0,
    }
    return render(request, 'core/dashboard.html', context)

def about(request):
    return render(request, 'core/about.html')

def contact(request):
    return render(request, 'core/contact.html')