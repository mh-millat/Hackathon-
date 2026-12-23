import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { AppError } from "../middleware/errorHandler";
import {
  createBookingSchema,
  createEventSchema,
  eventIdParamSchema,
} from "../schemas/event.schema";

export async function createEvent(req: Request, res: Response): Promise<void> {
  const data = createEventSchema.parse(req.body);
  const event = await prisma.event.create({ data });

  res.status(201).json({
    success: true,
    data: event,
  });
}

export async function listEvents(_req: Request, res: Response): Promise<void> {
  const events = await prisma.event.findMany({
    orderBy: { date: "asc" },
    include: {
      _count: {
        select: { bookings: true },
      },
    },
  });

  const data = events.map(({ _count, ...event }) => {
    const bookedSeats = _count.bookings;
    return {
      ...event,
      bookedSeats,
      availableSeats: Math.max(0, event.totalSeats - bookedSeats),
    };
  });

  res.json({
    success: true,
    data,
  });
}

export async function bookEvent(req: Request, res: Response): Promise<void> {
  const { id: eventId } = eventIdParamSchema.parse(req.params);
  const { name, email } = createBookingSchema.parse(req.body);

  const booking = await prisma.$transaction(async (tx) => {
    const event = await tx.event.findUnique({
      where: { id: eventId },
      include: {
        _count: {
          select: { bookings: true },
        },
      },
    });

    if (!event) {
      throw new AppError(404, "Event not found");
    }

    const existingBooking = await tx.booking.findUnique({
      where: {
        eventId_email: { eventId, email },
      },
    });

    if (existingBooking) {
      throw new AppError(409, "This email has already booked a seat for this event");
    }

    if (event._count.bookings >= event.totalSeats) {
      throw new AppError(409, "Event is fully booked");
    }

    return tx.booking.create({
      data: {
        eventId,
        name,
        email,
      },
    });
  });

  res.status(201).json({
    success: true,
    data: booking,
  });
}
