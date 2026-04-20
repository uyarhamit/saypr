// src/common/pipes/parse-date.pipe.ts
import { PipeTransform, BadRequestException } from '@nestjs/common';

export class ParseDatePipe implements PipeTransform {
  transform(value: string) {
    const regex = /^\d{4}-\d{2}-\d{2}$/;

    if (!regex.test(value)) {
      throw new BadRequestException(
        'Date is not valid. Please enter a valid date in the format YYYY-MM-DD',
      );
    }

    const parsed = new Date(value);

    if (isNaN(parsed.getTime())) {
      throw new BadRequestException(
        'Date is not valid. Please enter a valid date in the format YYYY-MM-DD',
      );
    }

    return parsed;
  }
}
