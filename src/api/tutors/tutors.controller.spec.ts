import { TutorsController } from '@/api/tutors/tutors.controller';
import { Test, TestingModule } from '@nestjs/testing';
import { TutorsService } from '@/api/tutors/tutors.service';
import { TutorResponseDto } from '@/api/tutors/dto/tutor-response.dto';
import { BaseResponseDto } from '@/shared/dto/base-response.dto';
import { CreateTutorDto } from '@/api/tutors/dto/create-tutor.dto';
import { TutorBookingResponseDto } from '@/api/bookings/dto/tutor-booking-response.dto';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('TutorsController', () => {
  let controller: TutorsController;
  const tutorMockedResponse: TutorResponseDto = {
    id: 1,
    name: 'test',
    email: 'email',
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  const mockTutorsService = {
    create: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
    tutorBookingByDate: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TutorsController],
      providers: [
        {
          provide: TutorsService,
          useValue: mockTutorsService,
        },
      ],
    }).compile();

    controller = module.get<TutorsController>(TutorsController);
  });

  describe('create', () => {
    it('should create a new tutor and return a BaseResponseDto', async () => {
      const createTutorDto: CreateTutorDto = {
        name: 'test',
        email: 'email',
      };
      mockTutorsService.create.mockResolvedValue(tutorMockedResponse);
      const result = await controller.create(createTutorDto);
      expect(mockTutorsService.create).toHaveBeenCalledWith(createTutorDto);
      expect(result).toBeInstanceOf(BaseResponseDto);
      expect(result.statusCode).toEqual(201);
      expect(result.data).toEqual(tutorMockedResponse);
    });
  });
  describe('findOne', () => {
    it('should return a tutor by ID wrapped in BaseResponseDto', async () => {
      const id = 1;
      mockTutorsService.findOne.mockResolvedValue(tutorMockedResponse);

      const result = await controller.findOne(id);
      expect(mockTutorsService.findOne).toHaveBeenCalledWith(id);

      expect(result.data).toEqual(tutorMockedResponse);
      expect(result.statusCode).toEqual(200);
      expect(result.data.id).toEqual(tutorMockedResponse.id);
      expect(result).toBeInstanceOf(BaseResponseDto);
    });
  });
  describe('update', () => {
    it('should update a tutor and return a BaseResponseDto', async () => {
      const id = 1;
      const updateTutorDto: CreateTutorDto = {
        name: 'test',
        email: 'email',
      };
      mockTutorsService.update.mockResolvedValue(tutorMockedResponse);
      const result = await controller.update(id, updateTutorDto);
      expect(mockTutorsService.update).toHaveBeenCalledWith(id, updateTutorDto);
      expect(result).toBeInstanceOf(BaseResponseDto);
      expect(result.statusCode).toEqual(200);
      expect(result.data).toEqual(tutorMockedResponse);
    });
  });
  describe('remove', () => {
    it('should remove a tutor and return a BaseResponseDto', async () => {
      const id = 1;
      mockTutorsService.remove.mockResolvedValue(tutorMockedResponse);
      const result = await controller.remove(id);
      expect(mockTutorsService.remove).toHaveBeenCalledWith(id);
      expect(result).toBeInstanceOf(BaseResponseDto);
      expect(result.statusCode).toEqual(200);
      expect(result.data).toEqual(tutorMockedResponse);
    });
  });
  describe('tutorAvailability', () => {
    it('should return a tutor booking by date wrapped in BaseResponseDto', async () => {
      const id = 1;
      const date = new Date('2026-04-21');
      const mockedTutorBooking: TutorBookingResponseDto[] = [
        { startTime: '09:00', endTime: '10:00', availability: true },
        { startTime: '10:00', endTime: '11:00', availability: true },
        { startTime: '11:00', endTime: '12:00', availability: false },
        { startTime: '12:00', endTime: '13:00', availability: true },
        { startTime: '13:00', endTime: '14:00', availability: true },
        { startTime: '14:00', endTime: '15:00', availability: true },
        { startTime: '15:00', endTime: '16:00', availability: true },
        { startTime: '16:00', endTime: '17:00', availability: true },
      ];

      mockTutorsService.tutorBookingByDate.mockResolvedValue(
        mockedTutorBooking,
      );

      const result = await controller.tutorAvailability(id, date);
      expect(mockTutorsService.tutorBookingByDate).toHaveBeenCalledWith(
        id,
        date,
      );
      expect(result).toBeInstanceOf(BaseResponseDto);
      expect(result.statusCode).toEqual(200);
      expect(result.data).toEqual(mockedTutorBooking);
      expect(result.data.length).toEqual(mockedTutorBooking.length);
      expect(result.data[1].availability).toEqual(true);
      expect(result.data[2].availability).toEqual(false);
    });
  });

  describe('error cases', () => {
    describe('findOne', () => {
      it('should throw NotFoundException when tutor is not found', async () => {
        const id = 1;
        mockTutorsService.findOne.mockRejectedValue(
          new NotFoundException('Tutor not found'),
        );
        await expect(controller.findOne(id)).rejects.toThrow(NotFoundException);
      });
    });
    describe('tutorAvailability', () => {
      describe('errors', () => {
        it('should throw NotFoundException when tutor is not found', async () => {
          const id = 1;
          const date = new Date('2026-04-21');
          mockTutorsService.tutorBookingByDate.mockRejectedValue(
            new NotFoundException('Tutor not found'),
          );
          await expect(controller.tutorAvailability(id, date)).rejects.toThrow(
            NotFoundException,
          );
        });
        it('should throw BadRequestException when date is not valid', async () => {
          const id = 1;
          const date = new Date('asd');
          mockTutorsService.tutorBookingByDate.mockRejectedValue(
            new BadRequestException(
              'Date is not valid. Please enter a valid date in the format YYYY-MM-DD',
            ),
          );
          await expect(controller.tutorAvailability(id, date)).rejects.toThrow(
            BadRequestException,
          );
        });
      });
    });
  });
});
