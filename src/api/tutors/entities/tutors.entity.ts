import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/shared/prisma/prisma.service';
import { bookingStatus, Prisma, Tutor } from '@/generated/prisma/client';
import { CreateTutorDto } from '@/api/tutors/dto/create-tutor.dto';
import { UpdateTutorDto } from '@/api/tutors/dto/update-tutor.dto';
import { TutorWithBookings } from '@/api/tutors/type/tutor-with-bookings.type';

@Injectable()
export class TutorsEntity {
  constructor(private readonly prismaService: PrismaService) {}

  /**
   * Creates a new tutor record in the database.
   *
   * @param {CreateTutorDto} createTutorDto - Data Transfer Object containing the details of the tutor to be created.
   * @return {Promise<Tutor>} A promise that resolves to the newly created tutor object.
   */
  async create(createTutorDto: CreateTutorDto): Promise<Tutor> {
    const data: Prisma.TutorCreateInput = {
      name: createTutorDto.name,
      email: createTutorDto.email,
    };
    return this.prismaService.tutor.create({
      data,
    });
  }

  /**
   * Retrieves a tutor record from the database based on the given ID.
   *
   * @param {number} id - The unique identifier of the tutor to be retrieved.
   * @return {Promise<Tutor | null>} A promise that resolves to the tutor object if found, or null if no tutor with the specified ID exists.
   */
  async findById(id: number): Promise<Tutor | null> {
    return this.prismaService.tutor.findUnique({
      where: { id },
    });
  }

  /**
   * Retrieves a tutor record by the given email address.
   *
   * @param {string} email - The email address of the tutor to find.
   * @return {Promise<Tutor | null>} A promise that resolves to the tutor object if found, or null if no tutor is found with the given email.
   */
  async findByEmail(email: string): Promise<Tutor | null> {
    return this.prismaService.tutor.findUnique({
      where: { email },
    });
  }

  /**
   * Updates an existing tutor's details in the database.
   *
   * @param {number} id - The unique identifier of the tutor to be updated.
   * @param {UpdateTutorDto} updateTutorDto - The data transfer object containing the updated tutor information.
   * @return {Promise<Tutor>} A promise that resolves to the updated tutor instance.
   */
  async update(id: number, updateTutorDto: UpdateTutorDto): Promise<Tutor> {
    const data: Prisma.TutorUpdateInput = {
      name: updateTutorDto.name,
    };

    return this.prismaService.tutor.update({
      where: {
        id,
      },
      data,
    });
  }

  /**
   * Deletes a tutor record by its unique identifier.
   *
   * @param {number} id - The unique identifier of the tutor to be deleted.
   * @return {Promise<Tutor>} A promise that resolves with the deleted tutor object.
   */
  async delete(id: number): Promise<Tutor> {
    return this.prismaService.tutor.delete({
      where: { id },
    });
  }

  /**
   * Retrieves bookings for a specific tutor on a given date.
   *
   * @param {number} tutorId - The unique identifier of the tutor.
   * @param {Date} date - The specific date for which bookings are to be retrieved.
   * @return {Promise<Tutor>} A promise that resolves to the tutor object along with their bookings for the specified date.
   */
  async tutorBookingByDate(
    tutorId: number,
    date: Date,
  ): Promise<TutorWithBookings | null> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    return this.prismaService.tutor.findUnique({
      where: {
        id: tutorId,
      },
      include: {
        bookings: {
          where: {
            startTime: {
              gte: startOfDay,
            },
            endTime: {
              lte: endOfDay,
            },
            status: bookingStatus.CONFIRMED,
          },
        },
      },
    });
  }
}
