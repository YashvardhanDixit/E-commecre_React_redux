/** @format */

const logger = (storeAPI) => (next) => (action) => {
  console.groupCollapsed("Action", action.type);
  console.log("Dispatching:", action);
  const result = next(action);
  console.log("Next state:", storeAPI.getState());
  console.groupEnd();
  return result;
};

export default logger;
