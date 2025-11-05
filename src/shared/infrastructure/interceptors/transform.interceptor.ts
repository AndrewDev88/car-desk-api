import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  StreamableFile,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

type TransformInterceptorResponse<T> = { data: T } | StreamableFile;

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, TransformInterceptorResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler<T>): Observable<TransformInterceptorResponse<T>> {
    return next.handle().pipe(
      map((data) => {
        if (data instanceof StreamableFile) {
          return data;
        }
        return { data } satisfies TransformInterceptorResponse<T>;
      }),
    );
  }
}