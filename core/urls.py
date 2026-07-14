from django.urls import path
from . import views

app_name = 'core'

urlpatterns = [
    path('', views.home, name='home'),
    path('dashboard/', views.dashboard, name='dashboard'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),
]
from django.views.generic import RedirectView
urlpatterns += [
    path('dashboard/', RedirectView.as_view(url='/dashboard/', permanent=True), name='dashboard'),
]
