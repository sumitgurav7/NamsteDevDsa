/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let maxProfit = 0;
    let minValue;
    for(let i = 0; i<prices.length; i++){
        if(minValue == undefined || prices[i] < minValue){
            minValue = prices[i]
        }
        let profit = prices[i] - minValue;
        maxProfit = profit > maxProfit ? profit : maxProfit
    }
    return maxProfit;
};

let prices = [7,1,5,3,6,4];
console.log(maxProfit(prices));

prices = [7,2,6,1,3,4];
console.log(maxProfit(prices));

prices = [7,6,4,3,1]
console.log(maxProfit(prices));