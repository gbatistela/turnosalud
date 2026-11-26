from django.urls import path
from .views import EspecialidadList, ProfesionalList, TurnosList, TurnoDetail

urlpatterns = [
    path('especialidades/', EspecialidadList.as_view()),
    path('profesionales/', ProfesionalList.as_view()),
    path('turnos/',TurnosList.as_view()),
    path('turnos/<int:pk>/', TurnoDetail.as_view()),
]