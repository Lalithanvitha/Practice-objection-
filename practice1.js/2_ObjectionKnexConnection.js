/*This file connects database and objection*/
const {Model} = require('objection');//import model class from objection library
const Knex = require('knex');
const config = require('./1_KnexFile');
const knex = Knex(config.development);
Model.knex(knex);
module.exports = {Model};
