
export class Order{
    constructor(
        public readonly id:string,
        public readonly userId:string,
        public readonly productIds:string[],
        public totalAmount:number,
        public status:'pending' | 'shipped' | 'delivered' | 'cancelled',
        public createdAt:Date,
        public updatedAt:Date
    ){}

    updateStatus(newStatus:'pending' | 'shipped' | 'delivered' | 'cancelled'){
        this.status = newStatus;
        this.updatedAt = new Date();
    }

    getOrderDetails(){
        return {
            id: this.id,
            userId: this.userId,
            productIds: this.productIds,
            totalAmount: this.totalAmount,
            status: this.status,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt
        };
    }


    addProduct(productId:string, amount:number){
        this.productIds.push(productId);
        this.totalAmount += amount;
        this.updatedAt = new Date();
    }

    removeProduct(productId:string, amount:number){
        const index = this.productIds.indexOf(productId);
        if(index > -1){
            this.productIds.splice(index, 1);
            this.totalAmount -= amount;
            this.updatedAt = new Date();
        }
    }
}