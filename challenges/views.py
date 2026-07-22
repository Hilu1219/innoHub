from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from .models import Challenge, Solution

def challenge_list(request):
    challenges = Challenge.objects.filter(is_active=True)
    context = {
        'challenges': challenges,
    }
    return render(request, 'challenges/list.html', context)

@login_required
def create_challenge(request):
    if not request.user.is_startup():
        messages.error(request, 'Only startups can create challenges!')
        return redirect('challenges:list')
    
    messages.info(request, 'Challenge creation form coming soon!')
    return redirect('challenges:list')

def challenge_detail(request, pk):
    challenge = get_object_or_404(Challenge, pk=pk)
    context = {
        'challenge': challenge,
    }
    return render(request, 'challenges/detail.html', context)

@login_required
def submit_solution(request, pk):
    messages.info(request, 'Solution submission coming soon!')
    return redirect('challenges:detail', pk=pk)

def solution_detail(request, pk):
    solution = get_object_or_404(Solution, pk=pk)
    context = {
        'solution': solution,
    }
    return render(request, 'challenges/solution_detail.html', context)

@login_required
def rate_solution(request, pk):
    messages.info(request, 'Rating feature coming soon!')
    return redirect('challenges:solution_detail', pk=pk)
@login_required
def my_challenges(request):
    """Show challenges created by the logged-in startup"""
    if not request.user.is_startup():
        messages.error(request, 'Only startups can view their challenges!')
        return redirect('challenges:list')
    
    challenges = Challenge.objects.filter(startup=request.user)
    context = {
        'challenges': challenges,
        'total_challenges': challenges.count(),
    }
    return render(request, 'challenges/my_challenges.html', context)

@login_required
def my_solutions(request):
    """Show solutions submitted by the logged-in innovator"""
    if not request.user.is_innovator():
        messages.error(request, 'Only innovators can view their solutions!')
        return redirect('challenges:list')
    
    solutions = Solution.objects.filter(innovator=request.user)
    context = {
        'solutions': solutions,
        'total_solutions': solutions.count(),
    }
    return render(request, 'challenges/my_solutions.html', context)