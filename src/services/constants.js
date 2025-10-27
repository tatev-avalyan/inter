export const CURRENCY_RUR = 643;
export const CURRENCY_USD = 840;
export const CURRENCY_EUR = 978;
export const CURRENCY_GBP = 826; //фунт стерлингов
export const CURRENCY_UAH = 980; //украинская гривна

export const CURRENCIES = {
  [CURRENCY_RUR]: 'RUB',
  [CURRENCY_USD]: 'USD',
  [CURRENCY_EUR]: 'EUR',
  [CURRENCY_GBP]: 'GBP',
  [CURRENCY_UAH]: 'UAH',
};

//for encashment
export const BILLS = {
  [CURRENCY_RUR]: [5000, 2000, 1000, 500, 100, 50],
  [CURRENCY_USD]: [100],
  [CURRENCY_EUR]: [50],
};

export const CASHMOVING_MONEY = {
  [CURRENCY_RUR]: [5000, 2000, 1000, 500, 200, 100, 50, 10, 5, 2, 1],
  [CURRENCY_USD]: [100, 50, 20, 10, 5, 2, 1],
  [CURRENCY_EUR]: [500, 200, 100, 50, 20, 10, 5],
  [CURRENCY_GBP]: [50, 20, 10, 5],
  [CURRENCY_UAH]: [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1],
};

export const ENCASHMENT_STATUSES = {
  entered: 'Введено',
  allowed: 'Разрешено',
  rejected: 'Отклонено',
  canceled: 'Аннулировано',
  uploaded: 'Загружено',
};
