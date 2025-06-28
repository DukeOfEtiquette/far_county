const { GenericContainer } = require('testcontainers');
const { execSync } = require('child_process');
module.exports = async () => {
  const container = await new GenericContainer('postgres', '16')
    .withEnvironment({
      POSTGRES_USER: 'test',
      POSTGRES_PASSWORD: 'test',
      POSTGRES_DB: 'testdb',
    })
    .withExposedPorts(5432)
    .start();
  const port = container.getMappedPort(5432);
  const host = container.getHost();
  const url = `postgresql://test:test@${host}:${port}/testdb?schema=public`;
  process.env.DATABASE_URL = url;
  execSync('npx prisma migrate deploy', { stdio: 'inherit' });
  execSync('npx prisma db seed', { stdio: 'inherit' });
  global.__DB_CONTAINER__ = container;
};
