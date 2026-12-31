function saveCollection(name, data) {
    const key = 'prs_' + name;
    const text = JSON.stringify(data);
    localStorage.setItem(key, text);
}

function loadCollection(name) {
    const key = 'prs_' + name;
    const text = localStorage.getItem(key);
    const collection = JSON.parse(text);
    return collection;
}

function initStorage() {
    const storedTickets = loadCollection('tickets');

    if (storedTickets === null) {
        saveCollection('tickets', tickets);
        saveCollection('robots', robots);
        saveCollection('customers', customers);
        saveCollection('users', users);
    }
}