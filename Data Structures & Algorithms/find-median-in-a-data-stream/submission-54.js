class MedianFinder {
    constructor() {
        this.data = []
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num) {
        let left = 0;
        let right = this.data.length;
        while(left < right){
            let mid = left + Math.floor((right - left) / 2);
            if(this.data[mid] < num){
                left = mid + 1;
            }else{
                right = mid;
            }
        }
        return this.data.splice(left, 0, num);
    }

    /**
     * @return {number}
     */
    findMedian() {
        let n = this.data.length;
        let mid = n >> 1;
        if(n & 1){
            return this.data[mid];
        }else{
            return (this.data[mid] + this.data[mid - 1]) / 2;
        }
    }
}
