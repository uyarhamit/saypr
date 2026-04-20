import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';

export function isDuration(
  fieldName: string,
  durationMinutes: number,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isDuration60',
      target: object.constructor,
      propertyName,
      constraints: [fieldName, durationMinutes],
      options: validationOptions,
      validator: {
        validate(value: Date, args: ValidationArguments) {
          const [startPropertyName, duration] = args.constraints;
          const startValue = (args.object as Record<string, Date>)[
            startPropertyName
          ];

          if (!(value instanceof Date) || !(startValue instanceof Date))
            return false;

          const diffMinutes =
            (value.getTime() - startValue.getTime()) / 1000 / 60;
          return diffMinutes === duration;
        },
      },
    });
  };
}
