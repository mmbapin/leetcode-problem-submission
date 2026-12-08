/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {
        let carry = 0;
        let result = new ListNode(-1);
        let dummy = result;

        while(l1 || l2 || carry){
            let l1Val = l1 ? l1.val : 0;
            let l2Val = l2 ? l2.val : 0;

            let next = (l1Val + l2Val + carry) % 10;
            result.next = new ListNode(next);
            result = result.next;
            carry = Math.floor((l1Val + l2Val + carry) / 10);
            l1 = l1 ? l1.next : 0;
            l2 = l2 ? l2.next : 0;
        }
        return dummy.next;
    }
}
