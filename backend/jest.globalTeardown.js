module.exports = async () => {
  if (global.__DB_CONTAINER__) {
    await global.__DB_CONTAINER__.stop();
  }
};
