from rest_framework import serializers
from .models import Especialidad
from .models import Profesional
from .models import Turno


class EspecialidadSerializer(serializers.ModelSerializer):
    class Meta:
        model = Especialidad
        fields = ['id', 'nombre']


class ProfesionalSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profesional
        fields = ['id', 'nombre','matricula','consultorio', 'especialidad']

class TurnoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Turno
        fields = ['id', 'paciente', 'profesional', 'fecha', 'hora_inicio', 'hora_fin', 'motivo', 'estado']