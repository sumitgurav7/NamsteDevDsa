

/**
 * @typedef {Object} ListNode
 * @property {Object} val - The car brand
 * @property {ListNode} next - The manufacturing year
 */

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    let tail = head;
    tail.next = null;
    let trav =head;
    while(trav !== null){
        let traveNext = trav.next
        if (traveNext) {
            let temp = tail;
            tail = traveNext;
            tail.next = temp;
            trav = trav.next;
        }
    }
    return tail;

};
//head = [1,2,3,4,5]