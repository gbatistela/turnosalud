from django.db import models
from django.contrib.auth.models import User

class Especialidad(models.Model):
    nombre = models.CharField(max_length=100)

    def __str__(self):
        return self.nombre
    

class Profesional(models.Model):
    nombre = models.CharField(max_length=100)
    matricula = models.CharField(max_length=100, default='')
    consultorio = models.CharField(max_length=100, default='')
    especialidad = models.ForeignKey(
        Especialidad,
        on_delete=models.CASCADE,
        related_name='profesionales'
    )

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
    hora = models.TimeField()
    estado = models.CharField(max_length=20,default='pendiente')

    def __str__(self):
        return f"{self.fecha} {self.hora} - {self.profesional}"