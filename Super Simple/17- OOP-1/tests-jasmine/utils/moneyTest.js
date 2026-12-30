import {formatCurrency} from '../../scripts/utils/money.js';

// create a test suite// 
describe('Test suite: formatCurrency', ()=>{
  //create a test in jasmine//
  it('converts cents into dollars', ()=>{
    
    //method to compare values in jasmine//
    expect(formatCurrency(2095)).toEqual('20.95');
  });

  it('works with 0', ()=>{
    expect(formatCurrency(0)).toEqual('0.00');
  });

  it('rounds up to nearest cents', ()=>{
    expect(formatCurrency(2000.5)).toEqual('20.01');
  })

  it('rounds down to the nearest cents', ()=>{
    expect(formatCurrency(2000.4)).toEqual('20.00')
  });

  it('works with a negative number', ()=>{
    expect(formatCurrency(-500)).toEqual('-5.00')
  });
});