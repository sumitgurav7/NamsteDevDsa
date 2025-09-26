/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} headA
 * @param {ListNode} headB
 * @return {ListNode}
 */
var getIntersectionNode = function(headA, headB) {
    let visited = new Set();

    let listA = headA;
    let listB = headB;
    while(listA || listB){
        if(listA){
            if (visited.has(listA)) {
                return listA;
            }
            visited.add(listA);
            listA = listA.next;
        }

        if(listB){
            if(visited.has(listB)){
                return listB;
            }
            visited.add(listB);
            listB = listB.next;
        }
    }
    return null;
};