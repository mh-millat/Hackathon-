import {
  Router,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from "express";
import {
  bookEvent,
  createEvent,
  listEvents,
} from "../controllers/event.controller";

type AsyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<void>;

/**
 * Wraps an async Express route handler so rejected promises reach errorHandler.
 */
function asyncHandler(fn: AsyncHandler): RequestHandler {
  return (req, res, next) => {
    void fn(req, res, next).catch(next);
  };
}

export const eventRouter = Router();

eventRouter.post("/", asyncHandler(createEvent));
eventRouter.get("/", asyncHandler(listEvents));
eventRouter.post("/:id/book", asyncHandler(bookEvent));
