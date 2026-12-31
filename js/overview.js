function init() {
    initStorage();
    const allTickets = loadCollection('tickets');
    console.log(allTickets);
}