import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from '@/api/students/dto/create-student.dto';
import { PrismaService } from '@/shared/prisma/prisma.service';
import { Prisma, Student } from '@/generated/prisma/client';
import { UpdateStudentDto } from '@/api/students/dto/update-student.dto';

@Injectable()
export class StudentsEntity {
  constructor(private readonly prismaService: PrismaService) {}

  /**
   * Creates a new student record in the database.
   *
   * @param {CreateStudentDto} createStudentDto - The data transfer object containing the student's name and email.
   * @return {Promise<Student>} A promise that resolves to the newly created student record.
   */
  async create(createStudentDto: CreateStudentDto): Promise<Student> {
    const data: Prisma.StudentCreateInput = {
      name: createStudentDto.name,
      email: createStudentDto.email,
    };

    return this.prismaService.student.create({
      data,
    });
  }

  /**
   * Retrieves a student record by its unique identifier.
   *
   * @param {number} id - The unique identifier of the student to be retrieved.
   * @return {Promise<Student | null>} A promise that resolves to the student object if found, or null if no student is found with the given identifier.
   */
  async findById(id: number): Promise<Student | null> {
    return this.prismaService.student.findUnique({
      where: { id },
    });
  }

  /**
   * Retrieves a student record based on their email address.
   *
   * @param {string} email - The email address of the student to be retrieved.
   * @return {Promise<Student | null>} A promise that resolves to the student object if found, or null if no student with the given email exists.
   */
  async findByEmail(email: string): Promise<Student | null> {
    return this.prismaService.student.findUnique({
      where: { email },
    });
  }

  /**
   * Updates the details of a student with the given ID.
   *
   * @param {number} id - The unique identifier of the student to be updated.
   * @param {UpdateStudentDto} updateStudentDto - The data transfer object containing the updated student details.
   * @return {Promise<Student>} A promise that resolves to the updated Student object.
   */
  async update(
    id: number,
    updateStudentDto: UpdateStudentDto,
  ): Promise<Student> {
    const data: Prisma.StudentUpdateInput = {
      name: updateStudentDto.name,
      updatedAt: new Date(),
    };

    return this.prismaService.student.update({
      where: { id },
      data,
    });
  }

  /**
   * Deletes a student record based on the provided ID.
   *
   * @param {number} id - The unique identifier of the student to be deleted.
   * @return {Promise<Student>} A promise that resolves to the deleted student object.
   */
  async delete(id: number): Promise<Student> {
    return this.prismaService.student.delete({
      where: { id },
    });
  }
}
