import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
  ParseIntPipe,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { BaseResponseDto } from '@/shared/dto/base-response.dto';
import { StudentResponseDto } from '@/api/students/dto/student-response.dto';

@Controller('students')
@ApiTags('Students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @ApiBody({
    description: 'Example body request',
    type: CreateStudentDto,
  })
  @ApiOperation({
    summary: 'Create student',
    description: 'Create a new student with the given details',
  })
  @HttpCode(HttpStatus.CREATED)
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Student create response',
    type: BaseResponseDto<StudentResponseDto>,
    example: {
      statusCode: HttpStatus.CREATED,
      message: 'Student created successfully',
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
    description: 'Student already exists with given email',
  })
  async create(
    @Body() createStudentDto: CreateStudentDto,
  ): Promise<BaseResponseDto<StudentResponseDto>> {
    const student = await this.studentsService.create(createStudentDto);

    return new BaseResponseDto(
      HttpStatus.CREATED,
      'Student created successfully',
      student,
    );
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get student',
    description: 'Get student by id',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the student to fetched',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Fetched student response',
    example: {
      statusCode: HttpStatus.OK,
      message: 'Student fetched successfully',
      type: BaseResponseDto<StudentResponseDto>,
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
    description: 'Student not found',
  })
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BaseResponseDto<StudentResponseDto>> {
    const student = await this.studentsService.findOne(id);

    return new BaseResponseDto(
      HttpStatus.OK,
      'Student fetched successfully',
      student,
    );
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update student',
    description: 'Update a student with id',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the student to be updated',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Updated student response',
    type: BaseResponseDto<StudentResponseDto>,
    example: {
      statusCode: HttpStatus.OK,
      message: 'Student updated successfully',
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
    description: 'Student not found',
  })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateStudentDto: UpdateStudentDto,
  ): Promise<BaseResponseDto<StudentResponseDto>> {
    const updatedStudent = await this.studentsService.update(
      id,
      updateStudentDto,
    );

    return new BaseResponseDto(
      HttpStatus.OK,
      'Student updated successfully',
      updatedStudent,
    );
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete student',
    description: 'Delete a student with id',
  })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Id of the student to be deleted',
  })
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: 'Deleted student response',
    type: BaseResponseDto<StudentResponseDto>,
    example: {
      statusCode: HttpStatus.OK,
      message: 'Student deleted successfully',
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
    description: 'Student not found',
  })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<BaseResponseDto<StudentResponseDto>> {
    const deletedStudent = await this.studentsService.remove(id);

    return new BaseResponseDto(
      HttpStatus.OK,
      'Student deleted successfully',
      deletedStudent,
    );
  }
}
