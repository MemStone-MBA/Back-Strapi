"use strict";

module.exports = {
  routes: [
    {
      method: "GET",
      path: "/users-friends/user/:userId",
      handler: "users-friend.findUserFriends",
      config: {
        policies: [],
      },
    },
    {
      method: "GET",
      path: "/users-friends/user/:username/:id",
      handler: "users-friend.findUserFriendsByUsername",
      config: {
        policies: [],
      },
    },
  ],
};
