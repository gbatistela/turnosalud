from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Especialidad
from .models import Profesional
from .models import Turno


class EspecialidadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Especialidad
        fields = ['id', 'nombre']


class ProfesionalSerializer(serializers.ModelSerializer):
    especialidad_id = serializers.PrimaryKeyRelatedField(
        source='especialidad', queryset=Especialidad.objects.all()
    )

    class Meta:
        model = Profesional
        fields = ['id', 'nombre', 'matricula', 'consultorio', 'especialidad_id']

class TurnoSerializer(serializers.ModelSerializer):
    paciente_id = serializers.PrimaryKeyRelatedField(
        source='paciente', queryset=User.objects.all()
    )
    profesional_id = serializers.PrimaryKeyRelatedField(
        source='profesional', queryset=Profesional.objects.all()
    )

    class Meta:
        model = Turno
        fields = ['id', 'paciente_id', 'profesional_id', 'fecha', 'hora_inicio', 'hora_fin', 'motivo', 'estado']