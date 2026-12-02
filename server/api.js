const express = require('express');
const apiRouter = express.Router();

const { getAllFromDatabase, getFromDatabaseById } = require('./db.js');

apiRouter.get('/minions', (req, res) => {
    const minions = getAllFromDatabase('minions');
    res.send(minions);
});

apiRouter.get('/minions/:minionId', (req, res) => {
    const minion = getFromDatabaseById('minions', req.params.minionId);
    if (minion) {
        res.send(minion);
    } else {
        res.status(404).send();
    }
});


module.exports = apiRouter;
