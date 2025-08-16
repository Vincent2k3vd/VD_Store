const errorResponse = (res, statusCode, error, data = null) => {
    return res.status(statusCode).json(
        {
            success: false,
            error,
            data,
            timestamp: new Date().toDateString()
        }
    );
};

const successResponse = (res, statusCode, message, data = null) => {
    return res.status(statusCode).json(
        {
            success: true,
            message,
            data,
            timestamp: new Date().toDateString()
        }
    );
};

module.exports = {
    errorResponse,
    successResponse
}