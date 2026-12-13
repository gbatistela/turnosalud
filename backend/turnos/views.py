from django.shortcuts import render, get_object_or_404

# Create your views here.

from rest_framework.views import APIView , status
from rest_framework.response import Response


from .models import Especialidad
from .models import Profesional
from .models import Turno
from .serializers import RegistroSerializer , LoginSerializer, TurnoSerializer, EspecialidadSerializer, ProfesionalSerializer
from .serializers import User
from django.contrib.auth import authenticate
from datetime import datetime, date, timedelta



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
        paciente = request.query_params.get('paciente_id')
        if paciente:
            turnos = Turno.objects.filter(paciente=paciente)
        else:
            turnos = Turno.objects.all()
        
        serializer = TurnoSerializer(turnos,many=True)
        return Response(serializer.data)
    def post(self,request):
        serializer = TurnoSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status= status.HTTP_201_CREATED)
        return Response(serializer.errors, status= status.HTTP_400_BAD_REQUEST)

class TurnoDetail(APIView):
    def get(self,request,pk):
        turno = get_object_or_404(Turno, pk=pk)
        serializer = TurnoSerializer(turno)
        return Response(serializer.data)
    def patch(self,request,pk):
        turno = get_object_or_404(Turno, pk=pk)
        serializer = TurnoSerializer(turno,data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status= status.HTTP_200_OK)
        return Response(serializer.errors, status= status.HTTP_400_BAD_REQUEST)
    def delete(self,request,pk):
        turno = get_object_or_404(Turno,pk=pk)
        turno.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

def datos_usuario(user):
    return {
        'id': user.id,
        'nombre': user.first_name or user.username,
        'email': user.email,
        'rol': 'admin' if user.is_staff else 'user',
    }


class Registro(APIView):
    def post(self, request):
        serializer = RegistroSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            return Response(datos_usuario(user), status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
     
class Login(APIView):
    def post(self,request):
        serializer = LoginSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        email = serializer.validated_data['email']
        password = serializer.validated_data['password']

        usuario = User.objects.filter(email=email).first()
        if usuario is None:
           return Response({'detail': 'Email o contraseña incorrectos'}, status=status.HTTP_401_UNAUTHORIZED) 

        user = authenticate(username=usuario.username,password=password)
        if user is None:
            return Response({'detail': 'Email o contraseña incorrectos'},status=status.HTTP_401_UNAUTHORIZED)

        return Response(datos_usuario(user), status=status.HTTP_200_OK)


class UsuarioList(APIView):
    def get(self, request):
        usuarios = User.objects.all()
        datos = [datos_usuario(u) for u in usuarios]
        return Response(datos, status=status.HTTP_200_OK)

class UsuarioDetail(APIView):
    def patch(self,request,pk):
        usuario = get_object_or_404(User,pk=pk)
        rol = request.data.get('rol')
        if rol not in ('admin','user'):
            return Response({'detail':'Rol invalido'},status=status.HTTP_400_BAD_REQUEST)
        usuario.is_staff = (rol =='admin')
        usuario.save()
        return Response(datos_usuario(usuario),status=status.HTTP_200_OK)
        

class Disponibilidad(APIView):
    def get(self, request,pk):
        profesional = get_object_or_404(Profesional,pk=pk)

        fecha = request.query_params.get('fecha')
        if not fecha:
            return Response({'detail': 'Falta la fecha'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            datetime.strptime(fecha, '%Y-%m-%d')
        except ValueError:
            return Response({'detail': 'Fecha inválida, use AAAA-MM-DD'}, status=status.HTTP_400_BAD_REQUEST)

        ocupadas = list(
            Turno.objects.filter(profesional=profesional, fecha=fecha)
            .exclude(estado='cancelado')
            .values_list('hora_inicio', flat=True)
        )

        libres= []
        hora = datetime.combine(date.today(), profesional.atencion_desde)
        limite = datetime.combine(date.today(), profesional.atencion_hasta)

        while hora + timedelta(hours=1) <= limite:
            if hora.time() not in ocupadas:
                libres.append(hora.strftime('%H:%M'))
            hora += timedelta(hours=1)

        return Response(libres, status=status.HTTP_200_OK)