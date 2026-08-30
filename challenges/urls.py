from django.urls import path
from . import views

app_name = 'challenges'

urlpatterns = [
    path('', views.challenge_list, name='list'),
    path('create/', views.create_challenge, name='create'),
    path('my/', views.my_challenges, name='my_challenges'),
    path('my-solutions/', views.my_solutions, name='my_solutions'),
    path('pending-reviews/', views.pending_reviews, name='pending_reviews'),
    path('<int:pk>/', views.challenge_detail, name='detail'),
    path('<int:pk>/solution/', views.submit_solution, name='submit_solution'),
    path('solution/<int:pk>/', views.solution_detail, name='solution_detail'),
    path('solution/<int:pk>/rate/', views.rate_solution, name='rate_solution'),
    path('solution/<int:pk>/collaborate/', views.request_collaboration, name='collaborate'),
    path('solution/<int:pk>/select/', views.select_solution, name='select_solution'),
    # ✅ ADD THIS
    path('send-collaboration-request/', views.send_collaboration_request, name='send_collaboration_request'), 
]