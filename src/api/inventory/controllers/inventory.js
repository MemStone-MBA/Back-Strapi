"use strict";

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController(
  "api::inventory.inventory",
  ({ strapi }) => ({
    async findUserCard(ctx) {
      const userId = ctx.params.userId;
      const entries = await strapi.entityService.findMany(
        "api::inventory.inventory",
        {
          filters: { idUser: userId },
        }
      );
      return ctx.send(entries);
    },
  })
);
