class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {

        let lowestRate = Math.max(...piles)
        let low = 1
        let high = lowestRate

        while (low < high){
            const mid = Math.floor((low + high) / 2)
            const canFinish = this.canFinishInTime(piles, h, mid)
            if ( canFinish && mid < lowestRate) lowestRate = mid
            if (!canFinish){
                low = mid + 1
            } else {
                high = mid
            }
        }

        return lowestRate
    }

    canFinishInTime(piles: number[], time: number, rate: number): Boolean {

        for (let i = 0; i < piles.length; i++){
            time -= Math.ceil(piles[i] / rate)
        }
        
        return time >= 0
    }
}
