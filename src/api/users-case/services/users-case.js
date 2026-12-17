'use strict';

/**
 * users-case service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::users-case.users-case');
