const express = require('express');
const apiRouter = express.Router();

const { getAllFromDatabase, getFromDatabaseById, addToDatabase, updateInstanceInDatabase, deleteFromDatabasebyId } = require('./db.js');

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

apiRouter.post('/minions', (req, res) => {
    const newMinion = addToDatabase('minions', req.body);
    if (!newMinion) {
        return res.status(404).send();
    }

    res.status(201).send(newMinion);
});


apiRouter.put('/minions/:minionId', (req, res) => {
    const updatedData = {...req.body, id: req.params.minionId};
    const updateMinion = updateInstanceInDatabase('minions', updatedData);
    if (!updateMinion) {
        return res.status(404).send();
    }

    res.send(updateMinion);
})

apiRouter.delete('/minions/:minionId', (req, res) => {
    const deletedMinion = deleteFromDatabasebyId('minions', req.params.minionId);
    if (!deletedMinion) {
        return res.status(404).send();
    }

    res.status(204).send();
})

module.exports = apiRouter;
