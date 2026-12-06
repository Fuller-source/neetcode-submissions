class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let profit = 0;
        let lowest = Number.MAX_SAFE_INTEGER
        
        for (let i = 0; i < prices.length; i++){
            if (lowest > prices[i]) lowest = prices[i]
            profit = Math.max(prices[i] - lowest, profit)
            console.log(`day: ${prices[i]}, diff: ${prices[i] - lowest}`)
            console.log(`profit: ${profit}, lowest: ${lowest}`)
            console.log()
        }

        return profit;
    }
}
