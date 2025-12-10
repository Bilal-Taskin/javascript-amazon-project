import {formatCurrency} from '../../scripts/utils/money.js'

//içerik olarak moneyTest.js dosyası ile aynı fonksiyonların ne işe yaradaığına oraadn bakabiliriz
describe('test suit: Format currency',  ()=>{
    it('convert cent into dollar', ()=>{ //expect gives us a object
        expect(formatCurrency(2095)).toEqual('20.95');
    });

    it('work with 0', ()=>{
        expect(formatCurrency(0)).toEqual('0.00');
    });

     it('rouds up to the nearest sent', ()=>{
        expect(formatCurrency(2000.5)).toEqual('20.01');
        
    });
});