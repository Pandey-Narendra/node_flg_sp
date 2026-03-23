export const appUrl = () => {
    return process.env.APP_URL || `http://localhost:${process.env.PORT || 5000}`;
};