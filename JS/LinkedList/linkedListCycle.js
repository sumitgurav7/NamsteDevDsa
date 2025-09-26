/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function(head) {
    let vistedNodes = new Set();
    let curr = head;
    while(curr){
        if(vistedNodes.has(curr.val)){
            return true;
        }
        vistedNodes.add(curr.val);
        curr = curr.next;
    }
    return false;
};