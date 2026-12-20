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
        let left = 0, right = this.data.length;
        // Binary search to find the correct insertion index
        while (left < right) {
            let mid = left + Math.floor((right - left) / 2);
            if (this.data[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        this.data.splice(left, 0, num);
    }

    /**
     * @return {number}
     */
    findMedian() {
        let n = this.data.length;
        let mid = n >> 1;
        if (n & 1) {
            return this.data[mid];
        } else {
            return (this.data[mid] + this.data[mid - 1]) / 2;
        }
    }
}
