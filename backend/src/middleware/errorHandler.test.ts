import express from 'express';
import request from 'supertest';
import { errorHandler } from './errorHandler';
import logger from '@src/utils/logger';

describe('errorHandler middleware', () => {
  it('catches errors and returns 500', async () => {
    const app = express();
    app.get('/', () => {
      throw new Error('boom');
    });
    const errorSpy = jest.spyOn(logger, 'error').mockImplementation();
    app.use(errorHandler);

    const res = await request(app).get('/');

    expect(res.status).toBe(500);
    expect(res.body).toEqual({ message: 'Internal server error' });
    expect(errorSpy).toHaveBeenCalled();
    errorSpy.mockRestore();
  });
});
