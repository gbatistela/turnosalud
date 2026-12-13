# Tests de reprogramar turno: python manage.py test turnos
from datetime import date, timedelta
from django.contrib.auth.models import User
from rest_framework.test import APITestCase
from .models import Especialidad, Profesional, Turno

class ReprogramarTests(APITestCase):
    def setUp(self):
        esp = Especialidad.objects.create(nombre='Clinica')
        self.prof = Profesional.objects.create(nombre='Dra X', matricula='10001', consultorio='C1', especialidad=esp)
        self.prof2 = Profesional.objects.create(nombre='Dr Y', matricula='10002', consultorio='C2', especialidad=esp)
        self.u = User.objects.create_user('a@a.com', 'a@a.com', 'pass12345')
        self.u2 = User.objects.create_user('b@b.com', 'b@b.com', 'pass12345')
        self.f1 = date.today() + timedelta(days=3)
        self.f2 = date.today() + timedelta(days=4)
        self.url = '/api/v1/turnos/'

    def crear(self, user, prof, fecha, hora):
        r = self.client.post(self.url, {'paciente_id': user.id, 'profesional_id': prof.id,
            'fecha': fecha.isoformat(), 'hora_inicio': hora, 'motivo': 'x'}, format='json')
        self.assertEqual(r.status_code, 201, r.data)
        return r.data['id']

    def test_reprogramar_a_horario_libre(self):
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        r = self.client.patch(f'{self.url}{tid}/', {'fecha': self.f2.isoformat(), 'hora_inicio': '11:00'}, format='json')
        self.assertEqual(r.status_code, 200, r.data)
        self.assertEqual(r.data['fecha'], self.f2.isoformat())
        self.assertEqual(r.data['hora_inicio'][:5], '11:00')
        self.assertEqual(r.data['hora_fin'][:5], '12:00')

    def test_reprogramar_a_horario_ocupado_da_400(self):
        self.crear(self.u2, self.prof, self.f2, '11:00')
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        r = self.client.patch(f'{self.url}{tid}/', {'fecha': self.f2.isoformat(), 'hora_inicio': '11:00'}, format='json')
        self.assertEqual(r.status_code, 400)

    def test_reprogramar_fuera_de_horario_da_400(self):
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        r = self.client.patch(f'{self.url}{tid}/', {'hora_inicio': '18:00'}, format='json')
        self.assertEqual(r.status_code, 400)

    def test_reprogramar_a_fecha_pasada_da_400(self):
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        ayer = date.today() - timedelta(days=1)
        r = self.client.patch(f'{self.url}{tid}/', {'fecha': ayer.isoformat()}, format='json')
        self.assertEqual(r.status_code, 400)

    def test_mismo_horario_no_se_pisa_a_si_mismo(self):
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        r = self.client.patch(f'{self.url}{tid}/', {'fecha': self.f1.isoformat(), 'hora_inicio': '10:00'}, format='json')
        self.assertEqual(r.status_code, 200, r.data)

    def test_cancelar_sigue_andando(self):
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        r = self.client.patch(f'{self.url}{tid}/', {'estado': 'cancelado'}, format='json')
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.data['estado'], 'cancelado')

    def test_horario_de_turno_cancelado_se_libera(self):
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        self.client.patch(f'{self.url}{tid}/', {'estado': 'cancelado'}, format='json')
        self.crear(self.u2, self.prof, self.f1, '10:00')

    def test_mismo_paciente_no_puede_tener_dos_turnos_a_la_misma_hora(self):
        self.crear(self.u, self.prof, self.f1, '10:00')
        r = self.client.post(self.url, {'paciente_id': self.u.id, 'profesional_id': self.prof2.id,
            'fecha': self.f1.isoformat(), 'hora_inicio': '10:00', 'motivo': 'x'}, format='json')
        self.assertEqual(r.status_code, 400)

    def test_mismo_paciente_en_otro_horario_se_puede(self):
        self.crear(self.u, self.prof, self.f1, '10:00')
        self.crear(self.u, self.prof2, self.f1, '11:00')

    def test_paciente_puede_pedir_si_el_otro_turno_esta_cancelado(self):
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        self.client.patch(f'{self.url}{tid}/', {'estado': 'cancelado'}, format='json')
        self.crear(self.u, self.prof2, self.f1, '10:00')

    def test_reprogramar_a_horario_donde_el_paciente_ya_tiene_otro_turno_da_400(self):
        self.crear(self.u, self.prof2, self.f2, '11:00')
        tid = self.crear(self.u, self.prof, self.f1, '10:00')
        r = self.client.patch(f'{self.url}{tid}/', {'fecha': self.f2.isoformat(), 'hora_inicio': '11:00'}, format='json')
        self.assertEqual(r.status_code, 400)
