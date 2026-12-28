export const getMongoUri = (environment: NodeJS.ProcessEnv): string => {
  // Respect an explicitly configured connection string (e.g. MongoDB Atlas).
  if (environment.MONGO_URI !== undefined) {
    return environment.MONGO_URI;
  }

  const user = encodeURIComponent(environment.MONGO_USER || 'master');
  const password = encodeURIComponent(
    environment.MONGO_PASSWORD || 'master123',
  );
  const host = environment.MONGO_HOST || 'localhost';
  const port = environment.MONGODB_PORT || '27017';
  const databaseName = encodeURIComponent(
    environment.MONGO_DB_NAME || 'bookmark',
  );

  return `mongodb://${user}:${password}@${host}:${port}/${databaseName}?authSource=admin`;
};
