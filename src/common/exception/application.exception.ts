import { ErrorExceptionType } from "../index";

abstract class ApplicationException extends Error {
  constructor(
    override message: string,
    public status: number,
    override cause?: unknown,
  ) {
    super();
    this.name = this.constructor.name;
  }
}

export class BadRequestException extends ApplicationException {
  constructor({ message = "Bad Requset", cause }: ErrorExceptionType) {
    super(message, 400, cause);
  }
}

export class NotFoundException extends ApplicationException {
  constructor({ message = "Not Found Error", cause }: ErrorExceptionType) {
    super(message, 404, cause);
  }
}

export class ConflictException extends ApplicationException {
  constructor({ message = "Conflict Error", cause }: ErrorExceptionType) {
    super(message, 409, cause);
  }
}

export class UnAuthorizedException extends ApplicationException {
  constructor({ message = "UnAuthorized Error", cause }: ErrorExceptionType) {
    super(message, 401, cause);
  }
}

export class ForbiddenException extends ApplicationException {
  constructor({ message = "Forbidden Error", cause }: ErrorExceptionType) {
    super(message, 403, cause);
  }
}
