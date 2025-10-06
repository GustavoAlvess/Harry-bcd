// src/models/bruxoModel.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// ... funções do model aqui ...

module.exports = {
  findAll,
  findById,
  create,
  update,
  deleteById
};