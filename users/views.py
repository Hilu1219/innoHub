from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.contrib.auth import login, authenticate, logout
from django.contrib.auth.forms import AuthenticationForm  # ✅ ADDED
from .forms import UserRegisterForm, UserUpdateForm

def register(request):
    if request.method == 'POST':
        form = UserRegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            messages.success(request, f'✅ Account created successfully! Welcome {user.username}! Please login to continue.')
            return redirect('/users/login/')
        else:
            messages.error(request, '❌ Please correct the errors below.')
    else:
        form = UserRegisterForm()
    return render(request, 'users/register.html', {'form': form})

def custom_login(request):
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)  # ✅ Now works
        if form.is_valid():
            username = form.cleaned_data.get('username')
            password = form.cleaned_data.get('password')
            user = authenticate(username=username, password=password)
            if user is not None:
                login(request, user)
                messages.success(request, f'✅ Welcome back, {username}! You have successfully logged in.')
                return redirect('core:dashboard')
            else:
                messages.error(request, '❌ Invalid username or password.')
        else:
            messages.error(request, '❌ Please enter a valid username and password.')
    else:
        form = AuthenticationForm()  # ✅ Now works
    return render(request, 'users/login.html', {'form': form})

@login_required
def profile(request):
    return render(request, 'users/profile.html')

@login_required
def edit_profile(request):
    if request.method == 'POST':
        form = UserUpdateForm(request.POST, request.FILES, instance=request.user)
        if form.is_valid():
            form.save()
            messages.success(request, '✅ Profile updated successfully!')
            return redirect('users:profile')
    else:
        form = UserUpdateForm(instance=request.user)
    return render(request, 'users/edit_profile.html', {'form': form})

def custom_logout(request):
    logout(request)
    messages.success(request, '✅ You have been logged out successfully!')
    return redirect('/')