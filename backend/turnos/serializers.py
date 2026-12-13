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
    hora_fin = serializers.TimeField(read_only=True)

    class Meta:
        model = Turno
        fields = ['id', 'paciente_id', 'profesional_id', 'fecha', 'hora_inicio', 'hora_fin', 'motivo', 'estado']

    def validate(self,data):
        if 'fecha' in data and data['fecha'] < date.today():
            raise serializers.ValidationError('No se puede reservar un turno en una fecha pasada.')

        # Si solo cambia el estado (confirmar o cancelar), no hay horario que revisar.
        if not any(campo in data for campo in ('fecha', 'hora_inicio', 'profesional')):
            return data

        # Al reprogramar (PATCH) llegan solo los campos que cambian: el resto sale del turno actual.
        turno = self.instance
        profesional = data.get('profesional', turno.profesional if turno else None)
        fecha = data.get('fecha', turno.fecha if turno else None)
        hora_inicio = data.get('hora_inicio', turno.hora_inicio if turno else None)
        if profesional is None or fecha is None or hora_inicio is None:
            return data

        inicio = datetime.combine(date.today(), hora_inicio)
        fin = inicio + timedelta(hours=1)
        desde = datetime.combine(date.today(),profesional.atencion_desde)
        hasta = datetime.combine(date.today(),profesional.atencion_hasta)

        if inicio < desde or fin > hasta:
            raise serializers.ValidationError(
                f'El profesional atiende de {profesional.atencion_desde:%H:%M} a {profesional.atencion_hasta:%H:%M}.'
            )

        ocupado = Turno.objects.filter(
            profesional = profesional,
            fecha = fecha,
            hora_inicio = hora_inicio,
        ).exclude(estado='cancelado')
        if turno:
            ocupado = ocupado.exclude(pk=turno.pk)  # el propio turno no cuenta como ocupado
        if ocupado.exists():
            raise serializers.ValidationError('Ese horario ya está ocupado.')

        # Una misma persona no puede tener dos turnos que se pisen, aunque sean con distintos profesionales.
        paciente = data.get('paciente', turno.paciente if turno else None)
        if paciente is not None:
            se_pisa = Turno.objects.filter(
                paciente = paciente,
                fecha = fecha,
                hora_inicio__lt = fin.time(),
                hora_fin__gt = hora_inicio,
            ).exclude(estado='cancelado')
            if turno:
                se_pisa = se_pisa.exclude(pk=turno.pk)
            if se_pisa.exists():
                raise serializers.ValidationError('Ya tenés un turno en ese horario.')

        data['hora_fin'] = fin.time()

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

