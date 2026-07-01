from django.urls import path
from . import views

urlpatterns = [

    path(
        'create/',
        views.create_student
    ),

    path(
        'list/',
        views.get_students
    ),

    path(
        'update/<int:pk>/',
        views.update_student
    ),

    path(
        'delete/<int:pk>/',
        views.delete_student
    ),

    path(
        'stats/',
        views.dashboard_stats
    ),

    path(
        'marks-chart/',
        views.student_marks_chart
    ),
    
    path('students/<int:pk>/', views.get_student),
]