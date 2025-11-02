import { ShipmentMethodVO } from "../value-objects/order.vo";
// import { v4 as uuidv4 } from 'uuid';


export class Shipment{
    private readonly id:string;
    private orderId:string;
    private address:string;
    private quantity:number;
    private productId:string;
    private shipmentDate:Date;
    private shipmentMethod:ShipmentMethodVO;
    private createdAt:Date;
    private updatedAt:Date;

    constructor(
        orderId:string,
        address:string,
        quantity:number,
        productId:string,
        shipmentDate:Date,
        shipmentMethod:ShipmentMethodVO
    ){
        // this.id = uuidv4();
        this.orderId = orderId;
        this.address = address;
        this.quantity = quantity;
        this.productId = productId;
        this.shipmentDate = shipmentDate;
        this.shipmentMethod = shipmentMethod;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}