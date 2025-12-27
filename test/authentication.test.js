'use strict';

const zapier = require('zapier-platform-core');
const App = require('../index');

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe('Authentication', () => {
  it('should authenticate with valid API key', async () => {
    const bundle = {
      authData: {
        apiKey: process.env.API_KEY,
      },
    };

    const response = await appTester(App.authentication.test, bundle);
    expect(response).toBeDefined();
    expect(response.id).toBeDefined();
  });

  it('should fail with invalid API key', async () => {
    const bundle = {
      authData: {
        apiKey: 'invalid_key',
      },
    };

    try {
      await appTester(App.authentication.test, bundle);
      // Should not reach here
      expect(true).toBe(false);
    } catch (error) {
      expect(error.message).toContain('401');
    }
  });
});

