import { Prisma } from '@/generated/prisma/client';

export type TutorWithBookings = Prisma.TutorGetPayload<{
  include: { bookings: true };
}>;
