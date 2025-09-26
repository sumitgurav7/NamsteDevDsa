/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */


/**
 * @typedef {Object} ListNode
 * @property {Object} val - The car brand
 * @property {ListNode} next - The manufacturing year
 */


/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var middleNode = function(head) {
    let size = 0;
    let traveNode = head
    while(traveNode !== null){
        traveNode = traveNode.next;
        size++
    }
    if(size == 0){
        return head;
    }
    let mid = ((size%2) == 0) ? (size/2) +1 : Math.ceil(size/2);
    traveNode = head
    while(mid > 1){
        traveNode = traveNode.next;
        mid --;
    }
    return traveNode;
};

/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var middleNode = function(head) {
    let size = 0;
    let traveNode = head
    let midNode = head;
    while(traveNode !== null){
        traveNode = traveNode.next;
        if(size%2 != 0){
            midNode = midNode.next
        }
    }

    return midNode;
    
};