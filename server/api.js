const express = require('express');
const apiRouter = express.Router();

const { createMeeting, getAllFromDatabase, getFromDatabaseById, addToDatabase, updateInstanceInDatabase, deleteFromDatabasebyId, deleteAllFromDatabase } = require('./db.js');
const checkMillionDollarIdea = require('./checkMillionDollarIdea.js');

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
        return res.status(400).send();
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

apiRouter.get('/ideas', (req, res) => {
    const ideas = getAllFromDatabase('ideas');
    res.send(ideas);
})

apiRouter.get('/ideas/:ideaId', (req, res) => {
    const idea = getFromDatabaseById('ideas', req.params.ideaId);
    if (!idea) {
        return res.status(404).send();
    }

    res.status(200).send(idea);
})

apiRouter.post('/ideas', checkMillionDollarIdea, (req, res) => {
    const newIdea = addToDatabase('ideas', req.body);
    if (!newIdea) {
        return res.status(400).send();
    }

    res.status(201).send(newIdea);
});

const checkIdeaExists = (req, res, next) => {
    const idea = getFromDatabaseById('ideas', req.params.ideaId);
    if (!idea) {
        return res.status(404).send();
    }

    next();
}

apiRouter.put('/ideas/:ideaId', checkIdeaExists, checkMillionDollarIdea, (req, res) => {
    const updatedData = {...req.body, id: req.params.ideaId};
    const updatedIdea = updateInstanceInDatabase('ideas', updatedData);
    if (!updatedIdea) {
        return res.status(404).send();
    }

    res.status(200).send(updatedIdea);
});

apiRouter.delete('/ideas/:ideaId', (req, res) => {
    const deletedIdea = deleteFromDatabasebyId('ideas', req.params.ideaId);
    if (!deletedIdea) {
        return res.status(404).send();
    }

    res.status(204).send();
});


apiRouter.get('/meetings', (req, res) => {
    const meetings = getAllFromDatabase('meetings');
    res.send(meetings);
});

apiRouter.post('/meetings', (req, res) => {
    const createdMeeting = createMeeting();
    const newMeeting = addToDatabase('meetings', createdMeeting);
    if (!newMeeting) {
        return res.status(400).send();
    }

    res.status(201).send(newMeeting);
});

apiRouter.delete('/meetings', (req, res) => {
    deleteAllFromDatabase('meetings');
     
    res.status(204).send();
});


apiRouter.get('/minions/:minionId/work', (req, res) => {
    const minion = getFromDatabaseById('minions', req.params.minionId);
    if (!minion) {
        return res.status(404).send();
    }

    const allWork = getAllFromDatabase('work');
    const minionWork = allWork.filter(work => {
        return work.minionId === req.params.minionId;
    });

    res.status(200).send(minionWork);
});

apiRouter.post('/minions/:minionId/work', (req, res) => {
    const newWork = {...req.body, minionId: req.params.minionId};
    const addedWork = addToDatabase('work', newWork);
    if (!addedWork) {
        return res.status(400).send();
    }

    res.status(201).send(addedWork);
});

apiRouter.put('/minions/:minionId/work/:workId', (req, res) => {
    const minion = getFromDatabaseById('minions', req.params.minionId);
    const work = getFromDatabaseById('work', req.params.workId);
    
    if(!minion || !work) {
        return res.status(404).send();
    }
    
    if(work.minionId !== req.params.minionId) {
        return res.status(400).send();
    }
    
    const updatedWork = {
        ...req.body,
        id: work.id,
        minionId: work.minionId
    }

    const savedWork = updateInstanceInDatabase('work', updatedWork);

    if (!savedWork) {
        return res.status(404).send();
    }

    res.status(200).send(savedWork);
});

apiRouter.delete('/minions/:minionId/work/:workId', (req, res) => {
    const minion = getFromDatabaseById('minions', req.params.minionId);
    const work = getFromDatabaseById('work', req.params.workId);

    if(!minion || !work) {
        return res.status(404).send();
    }

    if (work.minionId !== req.params.minionId) {
    return res.status(400).send();
    }
    
    const deletedWork = deleteFromDatabasebyId('work', req.params.workId);
    if (!deletedWork) {
        return res.status(404).send();
    }

    res.status(204).send();
});



module.exports = apiRouter;
