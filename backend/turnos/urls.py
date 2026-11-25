from django.urls import path
from .views import EspecialidadList
from .views import ProfesionalList

urlpatterns = [
    path('especialidades/', EspecialidadList.as_view()),
    path('profesionales/', ProfesionalList.as_view()),
]