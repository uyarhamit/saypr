import {
  Controller,
  Post,
  Body,
  Patch,
  Param,
  HttpStatus,
  HttpCode,
  ParseIntPipe,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { BaseResponseDto } from '@/shared/dto/base-response.dto';
import { BookingResponseDto } from '@/api/bookings/dto/booking-response.dto';
import { bookingStatus } from '@/generated/prisma/enums';

@Controller('bookings')
@ApiTags('Bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  @ApiBody({
    description: 'Example body request',
    type: CreateBookingDto,
  })
  @ApiOperation({
    summary: 'Create booking',
    description: 'Create a new booking with the given details',
  })
  @HttpCode(HttpStatus.CREATED)
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Booking create response',
    type: BaseResponseDto<BookingResponseDto>,
    example: {
      statusCode: 201,
      message: 'Booking created successfully',
      data: {
        id: 2,
        studentId: 1,
        tutorId: 1,
        startTime: new Date(),
        endTime: new Date(),
        durationMinutes: 60,
        status: bookingStatus.CONFIRMED,
        urgent: false,
        createdAt: new Date(),
        updatedAt: null,
        student: {
          id: 1,
          name: 'Student',
          email: 'student@email.com',
        },
        tutor: {
          id: 1,
          name: 'Tutor',
          email: 'tutor@email.com',
        },
      },
      timestamp: new Date(),
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Not found examples',
    content: {
      'application/json': {
        examples: {
          tutorNotFound: {
            summary: 'Tutor not found',
            value: {
              statusCode: HttpStatus.NOT_FOUND,
              message: 'Tutor not found',
              error: 'Not Found',
            },
          },
          studentNotFound: {
            summary: 'Student not found',
            value: {
              statusCode: HttpStatus.NOT_FOUND,
              message: 'Student not found',
              error: 'Not Found',
            },
          },
        },
      },
    },
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Bad request examples',
    content: {
      'application/json': {
        examples: {
          notAvailable: {
            summary: 'Tutor not available',
            value: {
              statusCode: HttpStatus.BAD_REQUEST,
              message: 'Tutor is not available for more than 6 hours',
              error: 'Bad Request',
            },
          },
          tutorBookedAlready: {
            summary: 'Tutor already booked',
            value: {
              statusCode: HttpStatus.BAD_REQUEST,
              message: 'Tutor is already booked for this time',
              error: 'Bad Request',
            },
          },
          workingHours: {
            summary: 'Working hours error',
            value: {
              statusCode: HttpStatus.BAD_REQUEST,
              message: 'Booking is not within working hours.',
              error: 'Bad Request',
            },
          },
          timeError: {
            summary: 'Booking time error',
            value: {
              statusCode: HttpStatus.BAD_REQUEST,
              message:
                'Bookings start and end time must at full hours (e.g. 10:00, 11:00)',
              error: 'Bad Request',
            },
          },
        },
      },
    },
  })
  async create(
    @Body() createBookingDto: CreateBookingDto,
  ): Promise<BaseResponseDto<BookingResponseDto>> {
    const booking = await this.bookingsService.create(createBookingDto);

    return new BaseResponseDto(
      HttpStatus.CREATED,
      'Booking created successfully',
      booking,
    );
  }

  @Patch(':id/cancel')
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the booking to should be canceled',
  })
  @ApiOperation({
    summary: 'Cancel Booking',
    description: 'Cancel a booking with id',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Canceled booking response',
    example: {
      statusCode: HttpStatus.OK,
      message: 'Booking has been cancelled',
      data: {
        id: 1,
        studentId: 1,
        tutorId: 1,
        startTime: '2026-04-21T06:00:00.000Z',
        endTime: '2026-04-21T07:00:00.000Z',
        durationMinutes: 60,
        status: 'CANCELED',
        urgent: true,
        createdAt: '2026-04-20T18:11:53.830Z',
        updatedAt: '2026-04-20T18:31:16.899Z',
      },
      timestamp: '2026-04-20T18:31:16.915Z',
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Booking not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Booking is already cancelled',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BaseResponseDto<BookingResponseDto>> {
    const cancelledBooking = await this.bookingsService.update(id);

    return new BaseResponseDto(
      HttpStatus.OK,
      'Booking has been cancelled',
      cancelledBooking,
    );
  }
}
