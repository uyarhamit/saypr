import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateTutorDto } from './dto/create-tutor.dto';
import { UpdateTutorDto } from './dto/update-tutor.dto';
import { TutorsEntity } from './entities/tutors.entity';
import { ConflictException } from '@nestjs/common/exceptions/conflict.exception';
import { TutorResponseDto } from '@/api/tutors/dto/tutor-response.dto';
import { TutorBookingResponseDto } from '@/api/bookings/dto/tutor-booking-response.dto';

@Injectable()
export class TutorsService {
  constructor(private readonly tutorEntity: TutorsEntity) {}

  /**
   * Creates a new tutor using the provided data transfer object.
   * Validates if a tutor with the given email already exists before creation.
   * Throws a ConflictException if the email is already in use.
   *
   * @param {CreateTutorDto} createTutorDto - The data transfer object containing the details of the tutor to be created.
   * @return {Promise<TutorResponseDto>} A promise that resolves to a response data transfer object containing the details of the created tutor.
   */
  async create(createTutorDto: CreateTutorDto): Promise<TutorResponseDto> {
    const checkEmailIfExists = await this.tutorEntity.findByEmail(
      createTutorDto.email,
    );

    if (checkEmailIfExists) {
      throw new ConflictException('Email already exists');
    }
    const tutor = await this.tutorEntity.create(createTutorDto);

    return new TutorResponseDto(tutor);
  }

  /**
   * Finds a single tutor by their unique identifier.
   *
   * @param {number} id - The unique identifier of the tutor to find.
   * @return {Promise<TutorResponseDto>} A promise that resolves to a TutorResponseDto object if the tutor is found.
   * @throws {NotFoundException} If no tutor is found with the given identifier.
   */
  async findOne(id: number): Promise<TutorResponseDto> {
    const tutor = await this.tutorEntity.findById(id);
    if (!tutor) {
      throw new NotFoundException('Tutor not found');
    }

    return new TutorResponseDto(tutor);
  }

  /**
   * Updates the details of an existing tutor based on the provided ID and update data.
   *
   * @param {number} id - The unique identifier of the tutor to update.
   * @param {UpdateTutorDto} updateTutorDto - The data transfer object containing the updated tutor details.
   * @return {Promise<TutorResponseDto>} A promise that resolves with the updated tutor's data as a response DTO.
   * @throws {NotFoundException} If no tutor is found with the provided ID.
   */
  async update(
    id: number,
    updateTutorDto: UpdateTutorDto,
  ): Promise<TutorResponseDto> {
    const tutor = await this.tutorEntity.findById(id);
    if (!tutor) {
      throw new NotFoundException('Tutor not found');
    }
    const updatedTutor = await this.tutorEntity.update(id, updateTutorDto);

    return new TutorResponseDto(updatedTutor);
  }

  /**
   * Removes a tutor by their unique identifier.
   *
   * @param {number} id - The unique identifier of the tutor to remove.
   * @return {Promise<TutorResponseDto>} A promise that resolves to the response DTO of the deleted tutor.
   * @throws {NotFoundException} Throws an error if the tutor is not found.
   */
  async remove(id: number): Promise<TutorResponseDto> {
    const tutor = await this.tutorEntity.findById(id);
    if (!tutor) {
      throw new NotFoundException('Tutor not found');
    }

    const deletedTutor = await this.tutorEntity.delete(id);

    return new TutorResponseDto(deletedTutor);
  }

  /**
   * Retrieves the booking availability for a specific tutor on a given date.
   *
   * @param {number} tutorId - The unique identifier of the tutor.
   * @param {Date} date - The date for which to retrieve booking availability.
   * @return {Promise<TutorBookingResponseDto[]>} A Promise resolving to an array of booking availability slots for the specified date.
   * @throws {BadRequestException} If the provided date is invalid or cannot be parsed.
   */
  async tutorBookingByDate(
    tutorId: number,
    date: Date,
  ): Promise<TutorBookingResponseDto[]> {
    const checkDateValid = new Date(date);
    if (checkDateValid.toString() === 'Invalid Date') {
      throw new BadRequestException(
        'Date is not valid. Please enter a valid date in the format YYYY-MM-DD',
      );
    }
    const tutor = await this.tutorEntity.tutorBookingByDate(tutorId, date);
    if (!tutor) {
      throw new NotFoundException('Tutor not found');
    }
    const result = [];

    for (let hour = 9; hour <= 17; hour++) {
      const slotStart = new Date(date);
      slotStart.setHours(hour, 0, 0, 0);

      const slotEnd = new Date(date);
      slotEnd.setHours(hour + 1, 0, 0, 0);

      const isAvailable = tutor?.bookings.some(
        (booking) => booking.startTime < slotEnd && booking.endTime > slotStart,
      );

      result.push({
        startTime: `${String(hour).padStart(2, '0')}:00`,
        endTime: `${String(hour + 1).padStart(2, '0')}:00`,
        availability: !isAvailable,
      });
    }

    return result.map((booking) => new TutorBookingResponseDto(booking));
  }
}
