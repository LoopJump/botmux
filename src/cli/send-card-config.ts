export interface BotmuxSendCardConfig {
  update_multi: true;
  width_mode?: 'fill';
  wide_screen_mode?: true;
}

/** Config for botmux's AUTO-GENERATED `botmux send` reply card.
 *
 * Custom cards (`--card-json` / `--card-file`) bypass this entirely and keep
 * the user-authored config untouched.
 */
export function buildBotmuxSendCardConfig(wide: boolean): BotmuxSendCardConfig {
  return wide
    ? {
        update_multi: true,
        width_mode: 'fill',
        wide_screen_mode: true,
      }
    : {
        update_multi: true,
      };
}
