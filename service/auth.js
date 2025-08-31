const sessionmap = new Map();

function setUser(id,user)
{
    sessionmap.set(id,user)
}

function getUser(id)
{
    return sessionmap.get(id);
}

module.exports = {
setUser,getUser
}