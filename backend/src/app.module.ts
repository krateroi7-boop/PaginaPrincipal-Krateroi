import { randomBytes } from 'node:crypto';
import { Logger, Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ThrottlerStorageRedisService } from '@nest-lab/throttler-storage-redis';
import { Redis } from 'ioredis';
import { validationSchema } from './common/config/validation.schema';
import { ApiModule } from './api/api.module';
import { AiModule } from './ai/ai.module';
import { QueuesModule, REDIS } from './queues/queues.module';
import { DatabaseModule } from './database/database.module';
import { crearHuellas, mensajeDeLimite } from './common/limites';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema,
    }),
    QueuesModule,

    /* El contador del límite por IP vive en Redis, no en la memoria del
       proceso. Con el almacenamiento en memoria, cada redespliegue —o
       cada reinicio del contenedor— devolvía el cupo a cero: quien
       estuviera abusando volvía a tener sus cinco envíos, y el corte
       dejaba de valer justo cuando más se necesitaba. Además, el día que
       corra más de una instancia del backend, cada una llevaría su
       propia cuenta y el límite real sería el doble o el triple del
       declarado.

       Tres topes, que cada ruta ajusta con @Throttle: `default` (por IP),
       `dia` y `espera` (por IP y navegador). Los valores de acá son
       holgados a propósito, para las rutas que no los ajustan. Cómo se
       reconoce al visitante está en common/limites.ts. */
    ThrottlerModule.forRootAsync({
      imports: [QueuesModule],
      inject: [REDIS, ConfigService],
      useFactory: (redis: Redis, config: ConfigService) => {
        let secreto = config.get<string>('HUELLA_SECRETO');
        if (!secreto) {
          /* Sin la variable el sitio funciona igual, pero la clave cambia
             en cada arranque y los contadores vuelven a cero. */
          secreto = randomBytes(32).toString('hex');
          new Logger('Limites').warn('Falta HUELLA_SECRETO: se usa una clave temporal.');
        }
        const huellas = crearHuellas(secreto);
        return {
          throttlers: [
            { name: 'default', ttl: 60_000, limit: 30, getTracker: huellas.porIp },
            { name: 'dia', ttl: 86_400_000, limit: 1000, getTracker: huellas.porVisitante },
            { name: 'espera', ttl: 1_000, limit: 10, getTracker: huellas.porVisitante },
          ],
          errorMessage: mensajeDeLimite,
          storage: new ThrottlerStorageRedisService(redis),
        };
      },
    }),
    DatabaseModule,
    AiModule,
    ApiModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
