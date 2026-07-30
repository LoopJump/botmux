import { describe, expect, it } from 'vitest';

import { buildBotmuxSendCardConfig } from '../src/cli/send-card-config.js';

describe('buildBotmuxSendCardConfig', () => {
  it('keeps the legacy default-width config when the feature is off', () => {
    expect(buildBotmuxSendCardConfig(false)).toEqual({
      update_multi: true,
    });
  });

  it('adds fill + wide-screen flags when the feature is on', () => {
    expect(buildBotmuxSendCardConfig(true)).toEqual({
      update_multi: true,
      width_mode: 'fill',
      wide_screen_mode: true,
    });
  });
});
