import type { NextFunction, Request, Response } from 'express';
import { parse, flatten, ValiError } from 'valibot';
import type { ObjectSchema, ObjectEntries } from 'valibot';

export const validateResource =
  (schema: ObjectSchema<ObjectEntries, undefined>) =>
  (req: Request, res: Response, next: NextFunction) => {
    const { params, body, query } = req;

    try {
      parse(schema, { params, body, query });
    } catch (err) {
      if (err instanceof ValiError) {
        const errors = flatten<typeof schema>(err.issues);
        return res.status(400).json({ data: null, errors });
      }
      next(err);
    }
  };
