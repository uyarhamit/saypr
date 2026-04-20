import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { TutorsService } from './tutors.service';
import { CreateTutorDto } from './dto/create-tutor.dto';
import { UpdateTutorDto } from './dto/update-tutor.dto';
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { BaseResponseDto } from '@/shared/dto/base-response.dto';
import { TutorResponseDto } from '@/api/tutors/dto/tutor-response.dto';
import { ParseDatePipe } from '@/shared/pipes/parse-date.pipe';
import { TutorBookingResponseDto } from '@/api/bookings/dto/tutor-booking-response.dto';

@Controller('tutors')
@ApiTags('Tutors')
export class TutorsController {
  constructor(private readonly tutorsService: TutorsService) {}

  @Post()
  @ApiBody({
    description: 'Example body request',
    type: CreateTutorDto,
  })
  @ApiOperation({
    summary: 'Create tutor',
    description: 'Create a new tutor with the given details',
  })
  @HttpCode(HttpStatus.CREATED)
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Tutor create response',
    type: BaseResponseDto<TutorResponseDto>,
    example: {
      statusCode: HttpStatus.CREATED,
      message: 'Tutor created successfully',
      data: {
        id: 1,
        name: 'string',
        email: 'string',
        createdAt: new Date().toISOString(),
        updatedAt: null,
      },
      timestamp: new Date().toISOString(),
    },
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Tutor already exists with given email',
  })
  async create(
    @Body() createTutorDto: CreateTutorDto,
  ): Promise<BaseResponseDto<TutorResponseDto>> {
    const tutor = await this.tutorsService.create(createTutorDto);
    return new BaseResponseDto(
      HttpStatus.CREATED,
      'Tutor created successfully',
      tutor,
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get tutor',
    description: 'Get tutor by id',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the tutor to fetched',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Fetched tutor response',
    example: {
      statusCode: HttpStatus.OK,
      message: 'Tutor fetched successfully',
      type: BaseResponseDto<TutorResponseDto>,
      data: {
        id: 1,
        name: 'string',
        email: 'string',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      timestamp: new Date().toISOString(),
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Tutor not found',
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BaseResponseDto<TutorResponseDto>> {
    const tutor = await this.tutorsService.findOne(id);

    return new BaseResponseDto(
      HttpStatus.OK,
      'Tutor fetched successfully',
      tutor,
    );
  }

  @Get(':id/availability')
  @ApiOperation({
    summary: 'Tutor availability',
    description: 'Get tutor availability by id and date',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the tutor to fetched',
  })
  @ApiQuery({
    name: 'date',
    type: String,
    description: 'Date of the tutor availability. Format YYYY-MM-DD',
    example: '2026-04-20',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    status: HttpStatus.OK,
    description: 'Tutor availabilities by date',
    example: {
      statusCode: 200,
      message: 'Tutor availabilities',
      data: [
        {
          startTime: '09:00',
          endTime: '10:00',
          availability: true,
        },
        {
          startTime: '10:00',
          endTime: '11:00',
          availability: true,
        },
        {
          startTime: '11:00',
          endTime: '12:00',
          availability: true,
        },
        {
          startTime: '12:00',
          endTime: '13:00',
          availability: true,
        },
        {
          startTime: '13:00',
          endTime: '14:00',
          availability: true,
        },
        {
          startTime: '14:00',
          endTime: '15:00',
          availability: true,
        },
        {
          startTime: '15:00',
          endTime: '16:00',
          availability: true,
        },
        {
          startTime: '16:00',
          endTime: '17:00',
          availability: true,
        },
        {
          startTime: '17:00',
          endTime: '18:00',
          availability: true,
        },
      ],
      timestamp: new Date().toISOString(),
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Tutor not found',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Date validation error. Format YYYY-MM-DD',
  })
  async tutorAvailability(
    @Param('id', ParseIntPipe) id: number,
    @Query('date', ParseDatePipe) date: Date,
  ): Promise<BaseResponseDto<TutorBookingResponseDto[]>> {
    const tutorAvailabilities = await this.tutorsService.tutorBookingByDate(
      id,
      date,
    );

    return new BaseResponseDto(
      HttpStatus.OK,
      'Tutor availabilities',
      tutorAvailabilities,
    );
  }
  @Patch(':id')
  @ApiOperation({
    summary: 'Update tutor',
    description: 'Update a tutor with id',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the tutor to be updated',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Updated tutor response',
    type: BaseResponseDto<TutorResponseDto>,
    example: {
      statusCode: HttpStatus.OK,
      message: 'Tutor updated successfully',
      data: {
        id: 1,
        name: 'string',
        email: 'string',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      timestamp: new Date().toISOString(),
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Tutor not found',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTutorDto: UpdateTutorDto,
  ): Promise<BaseResponseDto<TutorResponseDto>> {
    const tutor = await this.tutorsService.update(id, updateTutorDto);

    return new BaseResponseDto(
      HttpStatus.OK,
      'Tutor updated successfully',
      tutor,
    );
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete tutor',
    description: 'Delete a tutor with id',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the tutor to be deleted',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Deleted tutor response',
    type: BaseResponseDto<TutorResponseDto>,
    example: {
      statusCode: HttpStatus.OK,
      message: 'Tutor deleted successfully',
      data: {
        id: 1,
        name: 'string',
        email: 'string',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      timestamp: new Date().toISOString(),
    },
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Tutor not found',
  })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BaseResponseDto<TutorResponseDto>> {
    const deletedTutor = await this.tutorsService.remove(id);

    return new BaseResponseDto(
      HttpStatus.OK,
      'Tutor deleted successfully',
      deletedTutor,
    );
  }
}
