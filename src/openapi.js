'use strict';
const doors = require('./doors/docs');
const drops = require('./drops/docs');
const pickups = require('./pickups/docs');
const parcels = require('./parcels/docs');
const { ok, refusal, problem } = require('./docs');

const health = {
  '/healthz': {
    get: {
      tags: ['health'],
      summary: 'Up, and the database answers',
      responses: {
        200: ok('The app and its database are up', { status: 'ok' }),
        503: refusal('The database cannot be reached',
          problem(503, '/errors/unavailable', 'Unavailable', 'The database cannot be reached', '/healthz')),
      },
    },
  },
};

const settings = {
  '/settings': {
    get: {
      tags: ['settings'],
      summary: 'The live settings, read-only',
      responses: { 200: ok('Current settings', { freeWindowHours: 48, sizes: ['S', 'M', 'L'] }) },
    },
  },
};

/** The OpenAPI 3 document, put together from each feature's own description. */
const document = {
  openapi: '3.0.3',
  info: { title: 'LockerLine', version: '1.0.0', description: 'The parcel room of one apartment tower.' },
  tags: [
    { name: 'doors', description: 'The wall of 48 doors' },
    { name: 'drops', description: 'A courier leaves a parcel' },
    { name: 'pickups', description: 'A resident collects with a code' },
    { name: 'parcels', description: 'One parcel and its history' },
    { name: 'settings', description: 'What the app was started with' },
    { name: 'health', description: 'Whether the app is up' },
  ],
  paths: { ...doors.paths, ...drops.paths, ...pickups.paths, ...parcels.paths, ...settings, ...health },
};

module.exports = { document };
