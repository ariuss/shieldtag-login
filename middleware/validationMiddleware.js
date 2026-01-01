import { ZodError } from "zod";

export function validateData(schema) {
  return (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorMessages = JSON.parse(error.message ?? "null");
        const errors = errorMessages?.reduce((acc, issue) => {
          acc[issue.path.join(".")] = issue.message;
          return acc;
        }, {});
        res.status(400).json({
          message: "One or more validation errors occurred.",
          errors: errors,
        });
      } else {
        res.status(500).json({
          message: "Server error",
        });
      }
    }
  };
}
