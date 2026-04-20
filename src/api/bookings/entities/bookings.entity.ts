import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/prisma/prisma.service';
import { CreateBookingDto } from '@/api/bookings/dto/create-booking.dto';
import { Booking, bookingStatus, Prisma } from '@/generated/prisma/client';

@Injectable()
export class BookingsEntity {
  constructor(private readonly prismaService: PrismaService) {}

  /**
   * Creates a new booking using the provided booking data.
   *
   * @param {CreateBookingDto} createBookingDto - The data transfer object containing the details needed to create a booking, including student ID, tutor ID, start time, and end time.
   * @return {Promise<Booking>} A promise that resolves to the newly created booking.
   */
  async create(createBookingDto: CreateBookingDto): Promise<Booking> {
    const data: Prisma.BookingCreateInput = {
      student: { connect: { id: createBookingDto.studentId } },
      tutor: { connect: { id: createBookingDto.tutorId } },
      startTime: new Date(createBookingDto.startTime),
      endTime: new Date(createBookingDto.endTime),
      durationMinutes: createBookingDto.durationMinutes,
      status: bookingStatus.CONFIRMED,
      urgent: createBookingDto.urgent,
    };

    return this.prismaService.booking.create({
      data,
      include: {
        student: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        tutor: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  /**
   * Finds a booking by its unique identifier and returns it.
   *
   * @param {number} id - The unique identifier of the booking to retrieve.
   * @return {Promise<Booking | null>} A promise that resolves to the booking object if found, or null if no booking is found with the given id.
   */
  async findById(id: number): Promise<Booking | null> {
    return this.prismaService.booking.findUnique({
      where: { id },
    });
  }

  /**
   * Checks if there is an overlapping booking for the specified tutor within the given time range.
   *
   * @param {number} tutorId - The unique identifier of the tutor.
   * @param {Date} startTime - The start time of the booking to check.
   * @param {Date} endTime - The end time of the booking to check.
   * @return {Promise<boolean>} A promise that resolves to `true` if there is an overlapping booking, or `false` otherwise.
   */
  async hasOverlappingBooking(
    tutorId: number,
    startTime: Date,
    endTime: Date,
  ): Promise<boolean> {
    const overlapping = await this.prismaService.booking.findFirst({
      where: {
        tutorId,
        status: bookingStatus.CONFIRMED,
        startTime: { lt: endTime },
        endTime: { gt: startTime },
      },
    });

    return !!overlapping;
  }

  /**
   * Cancels a booking by updating its status to "CANCELED" and updating the timestamp.
   *
   * @param {number} id - The identifier of the booking to be canceled.
   * @return {Promise<Booking>} A promise that resolves to the updated booking object.
   */
  async setCancelBooking(id: number): Promise<Booking> {
    return this.prismaService.booking.update({
      where: {
        id,
      },
      data: {
        status: bookingStatus.CANCELED,
        updatedAt: new Date(),
      },
    });
  }

  /**
   * Calculates the total confirmed booking duration for a specific tutor within a given time range.
   *
   * @param tutorId The unique identifier of the tutor.
   * @param startTime The start of the time range for which the total duration is calculated.
   * @param endTime The end of the time range for which the total duration is calculated.
   * @return The total duration of confirmed bookings in minutes within the specified time range.
   */
  async tutorTotalDuration(
    tutorId: number,
    startTime: Date,
    endTime: Date,
  ): Promise<number> {
    const startOfDay = new Date(startTime);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(endTime);
    endOfDay.setHours(23, 59, 59, 999);

    const totalDuration = await this.prismaService.booking.aggregate({
      where: {
        tutorId,
        startTime: { lt: endOfDay },
        endTime: { gt: startOfDay },
        status: bookingStatus.CONFIRMED,
      },
      _sum: {
        durationMinutes: true,
      },
    });

    return totalDuration._sum.durationMinutes ?? 0;
  }
}
