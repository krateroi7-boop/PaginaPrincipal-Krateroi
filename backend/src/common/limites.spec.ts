import type { ExecutionContext } from '@nestjs/common';
import type { ThrottlerLimitDetail } from '@nestjs/throttler';
import { DIA, HORA, crearHuellas, mensajeDeLimite } from './limites';

const SECRETO = 'a'.repeat(64);
const peticion = (ip: string, ua = 'Mozilla/5.0') => ({ ip, headers: { 'user-agent': ua } });

describe('crearHuellas', () => {
  const huellas = crearHuellas(SECRETO);

  it('no deja la IP a la vista: entrega un HMAC-SHA256 en hexadecimal', () => {
    const h = huellas.porIp(peticion('203.0.113.7'));
    expect(h).toMatch(/^[0-9a-f]{64}$/);
    expect(h).not.toContain('203.0.113.7');
  });

  it('da lo mismo para el mismo visitante y distinto para otro', () => {
    expect(huellas.porIp(peticion('203.0.113.7'))).toBe(huellas.porIp(peticion('203.0.113.7')));
    expect(huellas.porIp(peticion('203.0.113.7'))).not.toBe(huellas.porIp(peticion('203.0.113.8')));
  });

  it('el tope por IP ignora el navegador; el por visitante no', () => {
    const a = peticion('203.0.113.7', 'Navegador A');
    const b = peticion('203.0.113.7', 'Navegador B');
    expect(huellas.porIp(a)).toBe(huellas.porIp(b));
    expect(huellas.porVisitante(a)).not.toBe(huellas.porVisitante(b));
  });

  it('depende de la clave: sin HUELLA_SECRETO no se puede recalcular', () => {
    const otra = crearHuellas('b'.repeat(64));
    expect(otra.porIp(peticion('203.0.113.7'))).not.toBe(huellas.porIp(peticion('203.0.113.7')));
  });
});

describe('mensajeDeLimite', () => {
  const ruta = (nombre: string) => ({ getHandler: () => ({ name: nombre }) }) as unknown as ExecutionContext;
  const tope = (ttl: number) => ({ ttl }) as ThrottlerLimitDetail;

  it('elige el texto según la ruta y el tope alcanzado', () => {
    expect(mensajeDeLimite(ruta('crearConsulta'), tope(DIA))).toMatch(/varias solicitudes tuyas hoy/);
    expect(mensajeDeLimite(ruta('crearConsulta'), tope(HORA))).toMatch(/Ya enviaste tu solicitud/);
    expect(mensajeDeLimite(ruta('crearConsulta'), tope(30_000))).toMatch(/Espera unos segundos/);
    expect(mensajeDeLimite(ruta('conversar'), tope(DIA))).toMatch(/asistente bastante por hoy/);
    expect(mensajeDeLimite(ruta('conversar'), tope(2_000))).toMatch(/Espera un momento/);
  });

  it('tiene un texto genérico para otras rutas', () => {
    expect(mensajeDeLimite(ruta('otraRuta'), tope(60_000))).toMatch(/Demasiadas peticiones/);
  });
});
