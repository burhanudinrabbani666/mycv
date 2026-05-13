import { NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ClassConstructor, plainToClass } from 'class-transformer';

export class SerializeInterceptor<T extends object> implements NestInterceptor {
  constructor(private dto: ClassConstructor<T>) {}

  intercept(ctx: ExecutionContext, handler: CallHandler): Observable<any> {
    return handler.handle().pipe(
      map((data: unknown) => {
        return plainToClass(this.dto, data, {
          excludeExtraneousValues: true,
        });
      }),
    );
  }
}
