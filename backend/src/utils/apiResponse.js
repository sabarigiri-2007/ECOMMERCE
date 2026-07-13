/**
 * Send a JSON error response in the standard error shape.
 * Success responses are returned directly (raw data) to match
 * what the frontend service layer expects from each endpoint.
 */
const sendError = (res, message, statusCode = 400, errors = null) => {
  const body = { success: false, message };
  if (errors) body.errors = errors;
  return res.status(statusCode).json(body);
};

module.exports = { sendError };
