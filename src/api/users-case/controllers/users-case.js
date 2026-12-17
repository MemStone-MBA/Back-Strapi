"use strict";

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController(
  "api::users-case.users-case",
  ({ strapi }) => ({
    async findUserCases(ctx) {
      const userId = ctx.params.userId;
      const entries = await strapi.entityService.findMany(
        "api::users-case.users-case",
        {
          filters: { idUser: userId },
        }
      );
      return ctx.send(entries);
    },
  })
);
