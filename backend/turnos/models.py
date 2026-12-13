from django.db import models
from django.contrib.auth.models import User
from django.core.validators import RegexValidator

class Especialidad(models.Model):
    nombre = models.CharField(max_length=100)

    def __str__(self):
        return self.nombre
    

class Profesional(models.Model):
    nombre = models.CharField(max_length=100)
    matricula = models.CharField(max_length=20,
                                unique=True,
                                validators=[RegexValidator(r'^\d{4,8}$', 'La matrícula debe tener entre 4 y 8 números')],)
    consultorio = models.CharField(max_length=100, 
                                   default='')
    especialidad = models.ForeignKey(
        Especialidad,
        on_delete=models.CASCADE,
        related_name='profesionales'
        )
    atencion_desde = models.TimeField(default='09:00')
    atencion_hasta = models.TimeField(default='17:00')

    def __str__(self):
        return self.nombre

class Turno(models.Model):
    paciente = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='turnos'
    )
    profesional = models.ForeignKey(
        Profesional,
        on_delete=models.CASCADE,
        related_name='turnos'
    )
    fecha = models.DateField()
    estado = models.CharField(max_length=20,default='pendiente')
    hora_inicio = models.TimeField()
    hora_fin = models.TimeField()
    motivo = models.TextField(blank=True, default='')

    def __str__(self):
        return f"{self.fecha} {self.hora_inicio} - {self.profesional}"