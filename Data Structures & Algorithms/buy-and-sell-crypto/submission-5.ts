class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let profit = 0;
        let lowest = [Number.MAX_SAFE_INTEGER, 0]
        
        for (let i = 0; i < prices.length; i++){
            if (lowest[0] > prices[i]) lowest = [prices[i], i]
            profit = Math.max(prices[i] - lowest[0], profit)
            console.log(`profit: ${profit}, lowest: ${lowest}`)
        }

        //console.log(`highest: ${highest}, lowest: ${lowest[0]}`)
        return profit;
    }
}
