from rest_framework import serializers
from django.contrib.auth.models import User
from datetime import datetime, date, timedelta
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

    def validate(self,data):
        if 'hora_inicio' not in data or 'hora_fin' not in data or 'profesional' not in data:
            return data

        inicio = datetime.combine(date.today(), data['hora_inicio'])
        fin = datetime.combine(date.today(), data['hora_fin'])

        if fin - inicio != timedelta(hours=1):
            raise serializers.ValidationError('El turno debe durar exactamente 1 hora.')

        profesional = data['profesional']

        if data['hora_inicio'] < profesional.atencion_desde or data['hora_fin'] > profesional.atencion_hasta:
            raise serializers.ValidationError(
                 f'El profesional atiende de {profesional.atencion_desde:%H:%M} a {profesional.atencion_hasta:%H:%M}.'
            )

        return data




class RegistroSerializer(serializers.Serializer):
    nombre = serializers.CharField(max_length=100)
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)

    def validate_email(self,value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError('Ya existe un usuario con ese email.')
        return value

    def create(self, validated_data):
        return User.objects.create_user(
            username=validated_data['email'],
            email=validated_data['email'],
            first_name=validated_data['nombre'],
            password=validated_data['password'],
        )

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

