import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

export function IsAfterDateDecorator(
  fieldName: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isAfter',
      target: object.constructor,
      propertyName,
      constraints: [fieldName],
      options: validationOptions,
      validator: {
        validate(value: Date, args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints;
          let relatedValue = (args.object as Record<string, Date>)[
            relatedPropertyName
          ];

          // check against current time
          if (relatedPropertyName === 'now') {
            relatedValue = new Date();
          }

          if (!value || !relatedValue) return false;

          const currentDate = new Date(value);
          const relatedDate = new Date(relatedValue);

          if (isNaN(currentDate.getTime()) || isNaN(relatedDate.getTime())) {
            return false;
          }

          return value > relatedValue;
        },
      },
    });
  };
}
