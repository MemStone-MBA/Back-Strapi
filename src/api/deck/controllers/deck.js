"use strict";

const { createCoreController } = require("@strapi/strapi").factories;

module.exports = createCoreController("api::deck.deck", ({ strapi }) => ({
  async findUserDeck(ctx) {
    const userId = ctx.params.userId;
    const entries = await strapi.entityService.findMany("api::deck.deck", {
      filters: { idUser: userId },
    });
    return ctx.send(entries);
  },
}));
