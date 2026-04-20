import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { BookingsEntity } from './entities/bookings.entity';
import { StudentsService } from '@/api/students/students.service';
import { TutorsService } from '@/api/tutors/tutors.service';
import { DateUtilService } from '@/shared/utils/date-util.service';
import { BookingResponseDto } from '@/api/bookings/dto/booking-response.dto';
import { bookingStatus } from '@/generated/prisma/enums';

@Injectable()
export class BookingsService {
  constructor(
    private readonly bookingEntity: BookingsEntity,
    private readonly studentsService: StudentsService,
    private readonly tutorsService: TutorsService,
    private readonly dateUtilService: DateUtilService,
  ) {}

  /**
   * Creates a new booking based on the provided details.
   *
   * @param {CreateBookingDto} createBookingDto - The data transfer object containing booking details, including tutor ID, student ID, start time, and end time.
   * @return {Promise<BookingResponseDto>} A promise that resolves to a BookingResponseDto object containing the details of the created booking.
   * @throws {BadRequestException} If the tutor is already booked for the specified time.
   */
  async create(
    createBookingDto: CreateBookingDto,
  ): Promise<BookingResponseDto> {
    if (
      createBookingDto.startTime.getMinutes() !== 0 ||
      createBookingDto.startTime.getSeconds() !== 0 ||
      createBookingDto.endTime.getMinutes() !== 0 ||
      createBookingDto.endTime.getSeconds() !== 0
    ) {
      throw new BadRequestException(
        'Bookings start and end time must at full hours (e.g. 10:00, 11:00)',
      );
    }
    // Check if the tutor exists
    await this.tutorsService.findOne(createBookingDto.tutorId);

    // Check if the student exists
    await this.studentsService.findOne(createBookingDto.studentId);

    // Check if the tutor total duration is less than 360 minutes
    const tutorTotalDuration = await this.bookingEntity.tutorTotalDuration(
      createBookingDto.tutorId,
      createBookingDto.startTime,
      createBookingDto.endTime,
    );

    if (tutorTotalDuration >= 360) {
      throw new BadRequestException(
        'Tutor is not available for more than 6 hours',
      );
    }

    // Check if the tutor is already booked for the specified time
    const checkOverLapping = await this.bookingEntity.hasOverlappingBooking(
      createBookingDto.tutorId,
      createBookingDto.startTime,
      createBookingDto.endTime,
    );

    if (checkOverLapping) {
      throw new BadRequestException('Tutor is already booked for this time');
    }

    // Check if the booking is within working hours
    const isBetweenWorkingHours = this.dateUtilService.isBetweenWorkingHours(
      createBookingDto.startTime,
      createBookingDto.endTime,
    );

    if (!isBetweenWorkingHours) {
      throw new BadRequestException('Booking is not within working hours.');
    }

    // Check if the booking is within the next 24 hours
    createBookingDto.urgent = this.dateUtilService.isUrgent(
      createBookingDto.startTime,
    );

    createBookingDto.durationMinutes = 60;

    const booking = await this.bookingEntity.create(createBookingDto);

    return new BookingResponseDto(booking);
  }

  /**
   * Updates the booking status to canceled for the given booking ID.
   *
   * @param {number} id - The unique identifier of the booking to be updated.
   * @return {Promise<BookingResponseDto>} A promise that resolves to the updated booking information.
   * @throws {NotFoundException} If the booking with the given ID is not found.
   * @throws {BadRequestException} If the booking is already canceled.
   */
  async update(id: number): Promise<BookingResponseDto> {
    const checkBooking = await this.bookingEntity.findById(id);

    if (!checkBooking) {
      throw new NotFoundException('Booking not found');
    }

    if (checkBooking.status === bookingStatus.CANCELED) {
      throw new BadRequestException('Booking is already cancelled');
    }

    const canceledBooking = await this.bookingEntity.setCancelBooking(id);

    return new BookingResponseDto(canceledBooking);
  }
}
