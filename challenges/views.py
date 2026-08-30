from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.utils import timezone
from django.db import models
from django.http import HttpResponseRedirect
from django.urls import reverse
from .models import Challenge, Solution, Rating, Collaboration
from .forms import ChallengeForm, SolutionForm, RatingForm

# ============================================================
# CHALLENGE VIEWS
# ============================================================

def challenge_list(request):
    """List all active challenges with search, filter, and sort"""
    challenges = Challenge.objects.filter(is_active=True)
    
    # Search
    search = request.GET.get('search')
    if search:
        challenges = challenges.filter(
            models.Q(title__icontains=search) | 
            models.Q(description__icontains=search) |
            models.Q(startup__company_name__icontains=search) |
            models.Q(startup__username__icontains=search)
        )
    
    # Category Filter
    category = request.GET.get('category')
    if category:
        challenges = challenges.filter(category=category)
    
    # Sort
    sort = request.GET.get('sort', 'newest')
    if sort == 'newest':
        challenges = challenges.order_by('-created_at')
    elif sort == 'oldest':
        challenges = challenges.order_by('created_at')
    elif sort == 'reward':
        challenges = challenges.order_by('-reward')
    elif sort == 'views':
        challenges = challenges.order_by('-views')
    elif sort == 'deadline':
        challenges = challenges.order_by('deadline')
    else:
        challenges = challenges.order_by('-created_at')
    
    context = {
        'challenges': challenges,
        'search': search,
        'category': category,
        'sort': sort,
    }
    return render(request, 'challenges/list.html', context)


@login_required
def create_challenge(request):
    """Create a new challenge (Startups only)"""
    
    if not request.user.is_startup():
        messages.error(request, '❌ Only startups can create challenges!')
        return redirect('challenges:list')
    
    if request.method == 'POST':
        form = ChallengeForm(request.POST)
        if form.is_valid():
            challenge = form.save(commit=False)
            challenge.startup = request.user
            challenge.save()
            messages.success(request, f'✅ Challenge "{challenge.title}" created successfully!')
            return redirect('challenges:detail', pk=challenge.pk)
        else:
            messages.error(request, '❌ Please correct the errors below.')
    else:
        form = ChallengeForm()
    
    return render(request, 'challenges/create.html', {'form': form})


def challenge_detail(request, pk):
    """View challenge details"""
    challenge = get_object_or_404(Challenge, pk=pk)
    challenge.views += 1
    challenge.save()
    
    solutions = challenge.solutions.filter(is_approved=True)
    
    context = {
        'challenge': challenge,
        'solutions': solutions,
    }
    return render(request, 'challenges/detail.html', context)


@login_required
def submit_solution(request, pk):
    """Submit a solution to a challenge (Innovators only)"""
    challenge = get_object_or_404(Challenge, pk=pk)
    
    if not request.user.is_innovator():
        messages.error(request, '❌ Only innovators can submit solutions!')
        return redirect('challenges:detail', pk=pk)
    
    if request.method == 'POST':
        form = SolutionForm(request.POST, request.FILES)
        if form.is_valid():
            solution = form.save(commit=False)
            solution.challenge = challenge
            solution.innovator = request.user
            solution.save()
            messages.success(request, f'✅ Solution "{solution.title}" submitted successfully!')
            return redirect('challenges:solution_detail', pk=solution.pk)
        else:
            messages.error(request, '❌ Please correct the errors below.')
    else:
        form = SolutionForm()
    
    return render(request, 'challenges/submit_solution.html', {'form': form, 'challenge': challenge})


def solution_detail(request, pk):
    """View solution details"""
    solution = get_object_or_404(Solution, pk=pk)
    solution.views += 1
    solution.save()
    
    ratings = solution.ratings.all()
    
    context = {
        'solution': solution,
        'ratings': ratings,
    }
    return render(request, 'challenges/solution_detail.html', context)


@login_required
def rate_solution(request, pk):
    """Rate a solution (Mentors only)"""
    solution = get_object_or_404(Solution, pk=pk)
    
    if not request.user.is_mentor():
        messages.error(request, '❌ Only mentors can rate solutions!')
        return redirect('challenges:solution_detail', pk=pk)
    
    if request.method == 'POST':
        form = RatingForm(request.POST)
        if form.is_valid():
            rating = form.save(commit=False)
            rating.solution = solution
            rating.mentor = request.user
            rating.save()
            
            if solution.ratings.count() >= 3:
                solution.is_approved = True
                solution.save()
            
            messages.success(request, f'✅ Rating submitted! Score: {rating.score}/5')
            return redirect('challenges:solution_detail', pk=pk)
        else:
            messages.error(request, '❌ Please correct the errors below.')
    else:
        form = RatingForm()
    
    return render(request, 'challenges/rate_solution.html', {'form': form, 'solution': solution})


@login_required
def my_challenges(request):
    """Show challenges created by the logged-in startup"""
    if not request.user.is_startup():
        messages.error(request, '❌ Only startups can view their challenges!')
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
        messages.error(request, '❌ Only innovators can view their solutions!')
        return redirect('challenges:list')
    
    solutions = Solution.objects.filter(innovator=request.user)
    context = {
        'solutions': solutions,
        'total_solutions': solutions.count(),
    }
    return render(request, 'challenges/my_solutions.html', context)


@login_required
def request_collaboration(request, pk):
    """Request collaboration with a startup for a solution"""
    solution = get_object_or_404(Solution, pk=pk)
    
    if request.user != solution.innovator:
        messages.error(request, '❌ Only the solution submitter can request collaboration!')
        return redirect('challenges:solution_detail', pk=pk)
    
    existing = Collaboration.objects.filter(
        challenge=solution.challenge,
        innovator=request.user
    ).first()
    
    if existing:
        messages.info(request, f'ℹ️ You already have a collaboration request for "{solution.challenge.title}". Status: {existing.get_status_display()}')
        return redirect('challenges:solution_detail', pk=pk)
    
    if request.method == 'POST':
        message = request.POST.get('message', '')
        Collaboration.objects.create(
            challenge=solution.challenge,
            innovator=request.user,
            startup=solution.challenge.startup,
            message=message,
            status='pending'
        )
        messages.success(request, f'✅ Collaboration request sent to {solution.challenge.startup.username}!')
        return redirect('challenges:solution_detail', pk=pk)
    
    return render(request, 'challenges/collaborate.html', {
        'solution': solution,
        'challenge': solution.challenge,
    })


@login_required
def pending_reviews(request):
    """Show solutions pending review for mentors"""
    if not request.user.is_mentor():
        messages.error(request, '❌ Only mentors can view pending reviews!')
        return redirect('challenges:list')
    
    solutions = Solution.objects.filter(
        is_approved=False
    ).exclude(
        ratings__mentor=request.user
    ).annotate(
        rating_count=models.Count('ratings')
    ).order_by('-submitted_at')
    
    context = {
        'solutions': solutions,
        'total_pending': solutions.count(),
    }
    return render(request, 'challenges/pending_reviews.html', context)


@login_required
def select_solution(request, pk):
    """Startup selects a solution as the winner"""
    solution = get_object_or_404(Solution, pk=pk)
    challenge = solution.challenge
    
    # Check if the user is the startup that owns this challenge
    if challenge.startup != request.user:
        messages.error(request, '❌ You are not authorized to select this solution!')
        return redirect('challenges:detail', pk=challenge.id)
    
    # Check if solution is already selected
    if solution.is_selected:
        messages.warning(request, '⚠️ This solution has already been selected!')
        return redirect('challenges:solution_detail', pk=solution.id)
    
    # Mark this solution as selected
    solution.is_selected = True
    solution.save()
    
    # Close the challenge
    challenge.is_active = False
    challenge.save()
    
    messages.success(request, f'✅ You have selected "{solution.title}" as the winning solution!')
    messages.success(request, f'🎉 Collaboration with {solution.innovator.username} can now begin!')
    
    return redirect('challenges:solution_detail', pk=solution.id)
@login_required
def send_collaboration_request(request):
    """Send a collaboration request from startup to innovator"""
    if request.method != 'POST':
        return redirect('challenges:list')
    
    solution_id = request.POST.get('solution_id')
    message = request.POST.get('message', '')
    
    solution = get_object_or_404(Solution, id=solution_id)
    
    # Check if the user is the startup that owns the challenge
    if solution.challenge.startup != request.user:
        messages.error(request, '❌ You are not authorized to send this request!')
        return redirect('challenges:solution_detail', pk=solution.id)
    
    # Check if collaboration already exists
    existing = Collaboration.objects.filter(
        challenge=solution.challenge,
        innovator=solution.innovator,
        startup=request.user
    ).first()
    
    if existing:
        messages.info(request, f'ℹ️ You already have a collaboration request with {solution.innovator.username}. Status: {existing.get_status_display()}')
        return redirect('challenges:solution_detail', pk=solution.id)
    
    # Create collaboration
    Collaboration.objects.create(
        challenge=solution.challenge,
        innovator=solution.innovator,
        startup=request.user,
        message=message,
        status='pending'
    )
    
    messages.success(request, f'✅ Collaboration request sent to {solution.innovator.username}! They will be notified.')
    return redirect('challenges:solution_detail', pk=solution.id)