import { sellerPayoutBody, sellerPayoutErrors } from '../../src/lib/platform/sellerPayout';

describe('seller confirmation payout', () => {
  it('rejects an empty bank transfer and accepts a complete one', () => {
    const empty = sellerPayoutErrors({ method: 'Bank transfer' });
    expect(empty.holder).toBeTruthy();
    expect(empty.bank).toBeTruthy();
    expect(empty.account).toBeTruthy();
    expect(empty.code).toBeTruthy();
    const mismatch = sellerPayoutErrors({
      method: 'NEFT', holder: 'Ada', bank: 'HDFC', account: '123456789', account2: '123456788', code: 'HDFC0001234',
    });
    expect(mismatch.account2).toMatch(/do not match/);
    expect(sellerPayoutErrors({
      method: 'RTGS', holder: 'Ada Obi', bank: 'HDFC Bank', account: '123456789012', account2: '123456789012', code: 'hdfc0001234',
    })).toEqual({});
  });

  it('keeps UPI and wallet rules and builds the API payload', () => {
    expect(sellerPayoutErrors({ method: 'UPI', bank: 'A', account: 'not-an-upi' }).account).toMatch(/UPI/);
    expect(sellerPayoutErrors({ method: 'UPI', bank: 'Ada Obi', account: 'ada@okbank' })).toEqual({});
    expect(sellerPayoutErrors({ method: 'Bitcoin', bank: 'Wallet', account: 'bc1q' }).account).toBeTruthy();
    expect(sellerPayoutBody({
      method: 'Bank transfer', holder: 'Ada Obi', bank: 'HDFC', account: '1234 5678 9012', code: 'hdfc0001234',
    })).toMatchObject({ method: 'bank_transfer', account: '123456789012', ifsc: 'HDFC0001234', holder: 'Ada Obi' });
  });
});
