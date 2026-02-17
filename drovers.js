const { database } = require("./database.js")

const hireDrovers = (herdSize) => {
    const drovers = []
    const allDrovers = database.drovers
    const numberNeeded = herdSize / 10

    for (let counter = 0; counter < numberNeeded; counter++) {
        const randomHerderIndex = Math.floor(Math.random() * allDrovers.length)
        drovers.push(allDrovers[randomHerderIndex])
    }
return drovers
}

module.exports = { hireDrovers }