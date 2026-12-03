from django.urls import path
from .views import EspecialidadList, ProfesionalList, TurnosList, TurnoDetail, Registro, Login, UsuarioList, UsuarioDetail, Disponibilidad

urlpatterns = [
    path('especialidades/', EspecialidadList.as_view()),
    path('profesionales/', ProfesionalList.as_view()),
    path('turnos/',TurnosList.as_view()),
    path('turnos/<int:pk>/', TurnoDetail.as_view()),
    path('registro/', Registro.as_view()),
    path('login/', Login.as_view()),
    path('usuarios/', UsuarioList.as_view()),
    path('usuarios/<int:pk>/', UsuarioDetail.as_view()),
    path('profesionales/<int:pk>/disponibilidad/', Disponibilidad.as_view()),
]