"use strict";

module.exports = {
  routes: [
    {
      method: "GET",
      path: "/inventories/user/:userId",
      handler: "inventory.findUserCard",
      config: {
        policies: [],
      },
    },
  ],
};
