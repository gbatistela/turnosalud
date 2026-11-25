from django.shortcuts import render

# Create your views here.

from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Especialidad
from .serializers import EspecialidadSerializer
from .models import Profesional
from .serializers import ProfesionalSerializer


class EspecialidadList(APIView):
    def get(self, request):
        especialidades = Especialidad.objects.all()
        serializer = EspecialidadSerializer(especialidades, many=True)
        return Response(serializer.data)

class ProfesionalList(APIView):
    def get(self, request):
        especialidades = Profesional.objects.all()
        serializer = ProfesionalSerializer(especialidades, many=True)
        return Response(serializer.data)
