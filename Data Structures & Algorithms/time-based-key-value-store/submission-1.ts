class TimeMap {
    // keyStore: Map<string, Map<number, string>>
    keyStore: Map<string, Set<[number, string]>>

    constructor() {
        this.keyStore = new Map();
    }

    /**
     * @param {string} key
     * @param {string} value
     * @param {number} timestamp
     * @return {void}
     */
    set(key: string, value: string, timestamp: number): void {
        let bucket = this.keyStore.get(key)
        if (!bucket){
            bucket = new Set<[number, string]>
            this.keyStore.set(key, bucket)
        }
        bucket.add([timestamp, value])
    }

    /**
     * @param {string} key
     * @param {number} timestamp
     * @return {string}
     */
    get(key: string, timestamp: number): string {

        if (!this.keyStore.get(key)) return ""
        let keySet = [...this.keyStore.get(key)]
        

        let low = 0
        let high = keySet.length - 1
        // 1,2,3,5,6,10
        while(low < high){
            const mid = Math.ceil((high + low)/2)
            if (keySet[mid][0] === timestamp){
                return keySet[mid][1]
            } else if (keySet[mid][0] < timestamp){
                low = mid
            } else {
                high = mid - 1
            }
        }



        return keySet[low][0] <= timestamp ? keySet[low][1] : ""
    }
}
