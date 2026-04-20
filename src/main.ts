import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  BadRequestException,
  ClassSerializerInterceptor,
  INestApplication,
  Logger,
  ValidationError,
  ValidationPipe,
} from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Saypr work case')
    .setDescription('Work case api documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document, {
    jsonDocumentUrl: '/swagger.json',
    swaggerOptions: {
      docExpansion: 'none',
    },
  });
}

function formatValidationErrors(validationErrors: ValidationError[]) {
  const errors = {};
  validationErrors.forEach((error) => {
    if (error.constraints) {
      errors[error.property] = Object.values(error.constraints);
    }
    if (error.children && error.children.length > 0) {
      errors[error.property] = formatValidationErrors(error.children);
    }
  });

  return errors;
}

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule);
  logger.log(`Running with HTTP in ${process.env.NODE_ENV}`);
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
    allowedHeaders: ['Content-Type'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      forbidUnknownValues: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      exceptionFactory: (validationErrors: ValidationError[] = []) => {
        const errors = formatValidationErrors(validationErrors);
        return new BadRequestException({
          message: errors,
          error: 'Bad Request',
          statusCode: 400,
        });
      },
    }),
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  setupSwagger(app);

  process.on('unhandledRejection', (reason) => {
    logger.error(`Unhandled Rejection: ${reason}`);
  });
  process.on('uncaughtException', (error) => {
    logger.error(`Uncaught Exception: ${error}`);
  });

  const port = process.env.PORT || 8080;
  await app.listen(port || '8080');

  Logger.log(`Application is running on: http://localhost:${port}`);
  Logger.log(`Swagger UI available at: http://localhost:${port}/swagger`);
  Logger.log(new Date());
}
bootstrap().then(() => console.log('Server started'));
