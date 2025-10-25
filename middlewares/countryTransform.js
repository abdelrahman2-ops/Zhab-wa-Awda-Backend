export const transformCountryData = (req, res, next) => {
    if (req.body.favTime && typeof req.body.favTime === "string") {
            req.body.favTime = [`${req.body.favTime.trim()}`];
    }
    if (req.body.favMonth && typeof req.body.favMonth === "string") {
            req.body.favMonth = [`${req.body.favMonth.trim()}`];
    }

    next();
};
