class Cart {
    constructor(userId) {
        this.userId = userId;
        this.items = [];
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }

    addItem(productId, quantity, price) {
        const existingItem = this.items.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({ productId, quantity, price });
        }
        this.updatedAt = new Date();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.productId !== productId);
        this.updatedAt = new Date();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.productId === productId);
        if (item) {
            item.quantity = quantity;
            this.updatedAt = new Date();
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    clear() {
        this.items = [];
        this.updatedAt = new Date();
    }
}

module.exports = Cart;