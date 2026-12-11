/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(["N/log"], (log) => {
  const beforeLoad = (scriptContext) => {
    log.debug({
      title: "Hello World",
      details: "My first SuiteScript 2.1 User Event Script!",
    });
  };

  const beforeSubmit = (scriptContext) => {};

  const afterSubmit = (scriptContext) => {};

  return {
    beforeLoad,
    beforeSubmit,
    afterSubmit,
  };
});
