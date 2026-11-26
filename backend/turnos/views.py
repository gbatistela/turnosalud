from django.shortcuts import render

# Create your views here.

from rest_framework.views import APIView , status
from rest_framework.response import Response

from .models import Especialidad
from .serializers import EspecialidadSerializer
from .models import Profesional
from .serializers import ProfesionalSerializer
from .models import Turno
from .serializers import TurnoSerializer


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

class TurnosList(APIView):
    def get(self,request):
        turnos = Turno.objects.all()
        serializer = TurnoSerializer(turnos,many=True)
        return Response(serializer.data)
    def post(self,request):
        serializer = TurnoSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status= status.HTTP_201_CREATED)
        return Response(serializer.errors, status= status.HTTP_400_BAD_REQUEST)

     