import { validationResult } from "express-validator";

const validateMiddleware = (req, res, next) => {
  const errorResult = validationResult(req);

  if (!errorResult.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errorResult.array(),
    });
  }

  next();
};

export default validateMiddleware;
