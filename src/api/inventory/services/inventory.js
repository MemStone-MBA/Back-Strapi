"use strict";

const { createCoreService } = require("@strapi/strapi").factories;

module.exports = createCoreService(
  "api::inventory.inventory",
  ({ strapi }) => ({
    async findByUserId(userId) {
      const { results, pagination } = await super.find({
        filters: { idUser: userId },
      });
      return { results, pagination };
    },
  })
);
