exports.activate = function (context) {
  console.log("Sample Addon Activated!");
  context.showMessage("Hello from Sample Addon!");
};

exports.deactivate = function () {
  console.log("Sample Addon Deactivated!");
};
