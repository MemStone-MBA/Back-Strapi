"use strict";

module.exports = {
  routes: [
    {
      method: "GET",
      path: "/users-cases/user/:userId",
      handler: "users-case.findUserCases",
      config: {
        policies: [],
      },
    },
  ],
};
