"use strict";

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController(
  "api::users-friend.users-friend",
  ({ strapi }) => ({
    async findUserFriends(ctx) {
      const userId = ctx.params.userId;

      const data1 = await strapi.entityService.findMany(
        "api::users-friend.users-friend",
        {
          filters: { userFriendId1: userId },
        }
      );
      const data2 = await strapi.entityService.findMany(
        "api::users-friend.users-friend",
        {
          filters: { userFriendId2: userId },
        }
      );

      const all = [...data1, ...data2];

      const results = await Promise.all(
        all.map((userFriend) => {
          const friendId =
            userFriend.userFriendId1 === userId
              ? userFriend.userFriendId2
              : userFriend.userFriendId1;

          return strapi
            .query("plugin::users-permissions.user")
            .findOne({ where: { id: friendId } });
        })
      );

      return ctx.send(results);
    },

    async findUserFriendsByUsername(ctx) {
      const { username, id: userID } = ctx.params;

      if (!username || !userID) {
        return ctx.send({ status: 404, message: "params not found" });
      }

      const userFriend = await strapi
        .query("plugin::users-permissions.user")
        .findOne({
          where: { username },
        });

      if (!userFriend || !userFriend.id) {
        return ctx.send({ status: 404, message: "Friend not found" });
      }

      await strapi.entityService.create("api::users-friend.users-friend", {
        data: {
          userFriendId1: userFriend.id.toString(),
          userFriendId2: userID,
        },
      });

      return ctx.send({ status: 200 });
    },
  })
);
