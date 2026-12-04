const checkMillionDollarIdea = (req, res, next) => {
    const { numWeeks, weeklyRevenue } = req.body;
    if (
        numWeeks == null ||
        weeklyRevenue == null ||
        !Number.isFinite(Number(numWeeks)) ||
        !Number.isFinite(Number(weeklyRevenue)) ||
        Number(numWeeks) <= 0 ||
        Number(weeklyRevenue) <= 0
    ) {
        return res.status(400).send();
    }

    const totalRevenue = Number(numWeeks) * Number(weeklyRevenue);
    if (totalRevenue < 1000000) {
        return res.status(400).send();
    }

    next();
};

// Leave this exports assignment so that the function can be used elsewhere
module.exports = checkMillionDollarIdea;
