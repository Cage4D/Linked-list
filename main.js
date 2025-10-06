class LinkedList {
    constructor() {
        this.list = []
    }

    append(value) {
        const node = new Node(value, null)
        this.list.push(node)
        this.assignNode()
    }
    
    prepend(value) {
        const node = new Node(value, null)
        this.list.unshift(node)
        this.assignNode()
    }

    size() {
        return this.list.length
    }

    head() {
        return this.list[0]
    }

    tail() {
        return this.list[this.list.length - 1]
    }

    at(index) {
        return !this.list[index] ? "undefined": this.list[index].value
    }

    pop() {
        this.list.pop()
        this.assignNode()
        return
    }

    contains(value) {
        for (const item of this.list) {
            if (item.value === value) return true
        }
        return false
    }

    find(value) {
        return this.list.findIndex(item => item && item.value === value)
    }

    toString() {
        let str = ""
        for (const item of this.list) {
            if (item !== null) {
                str += `(${item.value}) -> `
            }
        }
        str += `${this.list[this.list.length - 1].nextNode}`
        return str
    }

    insertAt(value, index) {
        if (!Number.isInteger(index) || index < 0 || value === "") return
        const node = new Node(value)
        if (index > this.list.length - 1) {
            index = this.list.length
            this.list.splice(index, 0, node)
            this.assignNode()
            return
        }
        node.nextNode = this.list[index].value
        this.list.splice(index, 0, node)
    }

    removeAt(index) {
        if (!Number.isInteger(index) || index < 0) return
        else if (index >= this.list.length) throw new Error("Out of range")
        else {
            this.list.splice(index, 1)
            this.assignNode()
        }
    }

    assignNode() {
        let index = 0
        for (const item of this.list) {
            if (item !== this.list[this.list.length - 1]) {
                item.nextNode = this.list[index + 1].value
                index += 1
            } else {
                item.nextNode = null
            }
        }
    }
}

class Node {
    constructor(value = null, nextNode = null) {
        this.value = value
        this.nextNode = nextNode
    }
}

const list = new LinkedList()