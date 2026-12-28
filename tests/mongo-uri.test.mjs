import assert from 'node:assert/strict';
import test from 'node:test';
import mongoose from 'mongoose';

import { getMongoUri } from '../dist/utils/mongo-uri.js';

test('Mongo driver parses raw credentials containing reserved URI characters', () => {
  const user = 'user:@#';
  const password = 'example:@/?#[]$% +';
  const databaseName = 'bookmark%test';
  const uri = getMongoUri({
    MONGO_USER: user,
    MONGO_PASSWORD: password,
    MONGO_HOST: 'mongodb',
    MONGODB_PORT: '27017',
    MONGO_DB_NAME: databaseName,
  });

  // Parse via the real Mongo driver without connecting to a server.
  const client = new mongoose.mongo.MongoClient(uri);
  assert.equal(client.options.credentials.username, user);
  assert.equal(client.options.credentials.password, password);
  assert.equal(client.options.credentials.source, 'admin');
  assert.equal(client.options.dbName, databaseName);
  assert.match(uri, /@mongodb:27017\//);
});

test('explicit MONGO_URI override is preserved', () => {
  const uri = 'mongodb://custom:demo@other-host:27018/other?authSource=admin';
  assert.equal(
    getMongoUri({ MONGO_URI: uri, MONGO_PASSWORD: 'ignored#' }),
    uri,
  );
});

test('local defaults remain unchanged', () => {
  assert.equal(
    getMongoUri({}),
    'mongodb://master:master123@localhost:27017/bookmark?authSource=admin',
  );
});
