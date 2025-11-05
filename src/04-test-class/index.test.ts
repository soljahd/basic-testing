import {
  BankAccount,
  getBankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from '.';
import lodash from 'lodash';

describe('BankAccount', () => {
  let bankAccount: BankAccount;
  beforeEach(() => {
    bankAccount = getBankAccount(100);
  });

  test('should create account with initial balance', () => {
    expect(bankAccount.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    expect(() => bankAccount.withdraw(200)).toThrow(InsufficientFundsError);
    expect(() => bankAccount.withdraw(200)).toThrow(
      'Insufficient funds: cannot withdraw more than 100',
    );
  });

  test('should throw error when transferring more than balance', () => {
    const secondBankAccount = getBankAccount(200);
    expect(() => bankAccount.transfer(200, secondBankAccount)).toThrow(
      InsufficientFundsError,
    );
    expect(() => bankAccount.transfer(200, secondBankAccount)).toThrow(
      'Insufficient funds: cannot withdraw more than 100',
    );
  });

  test('should throw error when transferring to the same account', () => {
    expect(() => bankAccount.transfer(100, bankAccount)).toThrow(
      TransferFailedError,
    );
    expect(() => bankAccount.transfer(100, bankAccount)).toThrow(
      'Transfer failed',
    );
  });

  test('should deposit money', () => {
    expect(bankAccount.deposit(40).getBalance()).toBe(140);
  });

  test('should withdraw money', () => {
    expect(bankAccount.withdraw(40).getBalance()).toBe(60);
  });

  test('should transfer money', () => {
    const secondBankAccount = getBankAccount(200);
    bankAccount.transfer(40, secondBankAccount);
    expect(bankAccount.getBalance()).toBe(60);
    expect(secondBankAccount.getBalance()).toBe(240);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    jest.spyOn(lodash, 'random').mockReturnValueOnce(40).mockReturnValueOnce(1);
    const balance = await bankAccount.fetchBalance();
    expect(balance).toBe(40);
  });

  test('should set new balance if fetchBalance returned number', async () => {
    jest.spyOn(bankAccount, 'fetchBalance').mockResolvedValue(60);
    await bankAccount.synchronizeBalance();
    expect(bankAccount.getBalance()).toBe(60);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    jest.spyOn(bankAccount, 'fetchBalance').mockResolvedValue(null);
    await expect(bankAccount.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
    await expect(bankAccount.synchronizeBalance()).rejects.toThrow(
      'Synchronization failed',
    );
  });
});
