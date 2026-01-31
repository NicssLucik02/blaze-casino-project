export const enum InputTypes {
  TEXT = 'text',
  EMAIL = 'email',
  PASSWORD = 'password',
  NUMBER = 'number',
}

export const enum ButtonTypes {
  BUTTON = 'button',
  SUBMIT = 'submit',
  RESET = 'reset',
}

export const enum GamesTypes {
  CRASH = 'crash',
  CASES = 'cases',
  MINES = 'mines',
  PLINKO = 'plinko',
}

export const enum RarityTypes {
  Common = 'Common',
  Uncommon = 'Uncommon',
  Rare = 'Rare',
  Epic = 'Epic',
  Legendary = 'Legendary',
  Gold = 'Gold',
}

export enum AppRoutes {
  LOGIN = '/login',
  SIGNUP = '/signup',
  DASHBOARD = '/',
  GAMES = '/games',
  GAMES_CRASH = `/games/${GamesTypes.CRASH}`,
  GAMES_CASES = `/games/${GamesTypes.CASES}`,
  GAMES_MINES = `/games/${GamesTypes.MINES}`,
  GAMES_PLINKO = `/games/${GamesTypes.PLINKO}`,
}
