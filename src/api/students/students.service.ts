import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { StudentsEntity } from './entities/students.entity';
import { StudentResponseDto } from '@/api/students/dto/student-response.dto';
import { ConflictException } from '@nestjs/common/exceptions/conflict.exception';

@Injectable()
export class StudentsService {
  constructor(private readonly studentEntity: StudentsEntity) {}

  /**
   * Creates a new student record in the system.
   *
   * @param {CreateStudentDto} createStudentDto - The data transfer object containing the details of the student to be created.
   * @return {Promise<StudentResponseDto>} A promise that resolves to the newly created student's response data transfer object.
   * @throws {ConflictException} If a student with the given email address already exists.
   */
  async create(
    createStudentDto: CreateStudentDto,
  ): Promise<StudentResponseDto> {
    const checkStudentEmail = await this.studentEntity.findByEmail(
      createStudentDto.email,
    );
    if (checkStudentEmail) {
      throw new ConflictException('Email already exists');
    }
    const student = await this.studentEntity.create(createStudentDto);

    return new StudentResponseDto(student);
  }

  /**
   * Finds and returns a single student by their unique identifier.
   *
   * @param {number} id - The unique identifier of the student to be retrieved.
   * @return {Promise<StudentResponseDto>} A promise that resolves to the student's data encapsulated in a StudentResponseDto object.
   * @throws {NotFoundException} If a student with the given id is not found.
   */
  async findOne(id: number): Promise<StudentResponseDto> {
    const student = await this.studentEntity.findById(id);
    if (!student) {
      throw new NotFoundException(`Student not found`);
    }

    return new StudentResponseDto(student);
  }

  /**
   * Updates the student record with the given ID using the provided updateStudentDto object.
   *
   * @param {number} id - The unique identifier of the student to update.
   * @param {UpdateStudentDto} updateStudentDto - The data transfer object containing the updated student information.
   * @return {Promise<StudentResponseDto>} A promise that resolves to the updated student data wrapped in a StudentResponseDto object.
   * @throws {NotFoundException} Throws an error if a student with the specified ID does not exist.
   */
  async update(
    id: number,
    updateStudentDto: UpdateStudentDto,
  ): Promise<StudentResponseDto> {
    const checkStudentExists = await this.studentEntity.findById(id);
    if (!checkStudentExists) {
      throw new NotFoundException(`Student not found`);
    }

    const updatedStudent = await this.studentEntity.update(
      id,
      updateStudentDto,
    );

    return new StudentResponseDto(updatedStudent);
  }

  /**
   * Removes a student record by its unique identifier.
   *
   * @param {number} id - The unique identifier of the student to be removed.
   * @return {Promise<StudentResponseDto>} A promise resolving to a data transfer object containing details of the removed student.
   * @throws {NotFoundException} If no student is found with the provided id.
   */
  async remove(id: number): Promise<StudentResponseDto> {
    const checkStudentExists = await this.studentEntity.findById(id);
    if (!checkStudentExists) {
      throw new NotFoundException(`Student not found`);
    }

    const deletedStudent = await this.studentEntity.delete(id);

    return new StudentResponseDto(deletedStudent);
  }
}
