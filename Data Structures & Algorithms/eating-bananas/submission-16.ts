class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {

        let low = 1
        let high = Math.max(...piles)

        while (low < high){
            const mid = Math.floor((low + high) / 2)
            const canFinish = this.canFinishInTime(piles, h, mid)
            if (!canFinish){
                low = mid + 1
            } else {
                high = mid
            }
        }

        return high
    }

    canFinishInTime(piles: number[], time: number, rate: number): boolean {

        for (let i = 0; i < piles.length; i++){
            time -= Math.ceil(piles[i] / rate)
        }
        
        return time >= 0
    }
}
