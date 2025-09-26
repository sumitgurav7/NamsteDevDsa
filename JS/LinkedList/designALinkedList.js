
/**
 * @typedef {Object} Node
 * @property {Object} val - The car brand
 * @property {Node} next - The manufacturing year
 */



var MyLinkedList = function() {
    /**
     * @type {Node}
     */
    this.head = undefined;

    /**
     * @type {Node}
     */
    this.tail = undefined;

    /**
     * @type {number}
     */
    this.size = 0;
};




/** 
 * @param {number} index
 * @return {number}
 */
MyLinkedList.prototype.get = function(index) {
    let ctr = 1;
    /** @type {Node} */
    let val = null;
    if(index >= this.size){
        return -1;
    }
    if(index === (this.size-1)){
        return this.tail.val;
    }
    val = this.head;
    while(ctr <=index && val){
        val = val.next
        ctr++;
    }
    return val.val
};

/** 
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtHead = function(val) {
    let newNode = {next: undefined, val :val};
    if(!this.head){
        this.head = newNode;
        this.tail = newNode;
    }else{
        newNode.next = this.head;
        this.head = newNode;
    }
    this.size =this.size+1;
};

/** 
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtTail = function(val) {
    let newNode = {next: undefined, val :val};
    if(!this.tail && !this.head){
        this.head = newNode;
        this.tail = newNode;
    } else {
        this.tail.next = newNode;
        this.tail = newNode;
    }
    
    this.size =this.size+1;
};

/** 
 * @param {number} index 
 * @param {number} val
 * @return {void}
 */
MyLinkedList.prototype.addAtIndex = function(index, val) {

    if(index == 0){
        this.addAtHead(val)
    }else if(index == (this.size)){
        this.addAtTail(val)
    } else if(index > this.size){
        return;
    }else {
        if(!this.head){return}

        let ctr = 1;
        let positionToAdd = this.head;
        while(ctr <= (index-1)){
            positionToAdd = positionToAdd.next
            ctr++;
        }
        let newNode = {val: val, next : positionToAdd.next}
        positionToAdd.next = newNode
        this.size = this.size+1
    }

    
};

/** 
 * @param {number} index
 * @return {void}
 */
MyLinkedList.prototype.deleteAtIndex = function(index) {
    if(!this.head){return}
    if(this.size <= index){return}
    if(index == 0){
        this.head = this.head?.next;
    } else {
        let ctr = 1;
        let positionToDelete = this.head;
        while(ctr <= (index -1)){
            positionToDelete = positionToDelete.next;
            ctr++
        }
        let positionToswap = positionToDelete.next?.next;
        positionToDelete.next = positionToswap;
        if(index == (this.size-1)){
            this.tail = positionToDelete;
        }
    }
    this.size = this.size-1;
};

/** 
 * Your MyLinkedList object will be instantiated and called as such: */
//  var obj = new MyLinkedList()
//  var param_1 = obj.get(1)
//  console.log(obj.addAtHead(1))
//  console.log(obj.addAtTail(3))
//  console.log(obj.addAtIndex(1,2))
//  console.log(obj.get(1))
//  console.log(obj.deleteAtIndex(1))
//  console.log(obj.get(1))

let funs = ["MyLinkedList","addAtHead","addAtHead","addAtHead","addAtIndex","deleteAtIndex","addAtHead","addAtTail","get","addAtHead","addAtIndex","addAtHead"]
let params = [[],[7],[2],[1],[3,0],[2],[6],[4],[4],[4],[5,0],[6]];
let obj;
exec();

funs = ["MyLinkedList","addAtHead","deleteAtIndex","addAtHead","addAtHead","addAtHead","addAtHead","addAtHead","addAtTail","get","deleteAtIndex","deleteAtIndex"]
params = [[],[2],[1],[2],[7],[3],[2],[5],[5],[5],[6],[4]]
exec()

funs = ["MyLinkedList","addAtHead","get","addAtHead","addAtHead","deleteAtIndex","addAtHead","get","get","get","addAtHead","deleteAtIndex"]
params = [[],[4],[1],[1],[5],[3],[7],[3],[3],[3],[1],[4]]
exec()

function exec() {
    for (let index = 0; index < funs.length; index++) {
        const element = funs[index];

        if (element === "MyLinkedList") {
            obj = new MyLinkedList();
        } else {
            console.log(obj[element].apply(obj, params[index]));
        }

    }
}
 


/**
 * @param {Node} head
 * @return {Node}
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
        }
        trav = trav.next;
    }
    return tail;

};
var tail;
/**
 * @param {Node} head
 * @return {Node}
 */
function reverseListRec(head){

    if(!head.next){
        return {next :head, tail: head}
    }

    let {next , tail}= reverseListRec(head.next);
    head.next = null;
    next.next = head;
    return {next: head, tail: tail};
}

obj = new MyLinkedList();
head = [1,2,3,4,5]
for (let index = 0; index < head.length; index++) {
    const element = head[index];
    obj.addAtTail(element);    
}
let res = reverseListRec(obj.head);
console.log(res)