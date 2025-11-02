import { JsonWebTokenError } from "@nestjs/jwt";
import { QueueService } from "../domain/ports/outbound-ports/queue.service";
import amqp from "amqplib";


export class QueueInfra implements QueueService{
    private connection: amqp.Connection;
    private channel: amqp.Channel;

    constructor(private readonly url:string){}

    async initialize(){
        this.connection = await amqp.connect(this.url);
        this.channel = await this.connection.createChannel();
    }

    async publish(topic: string, payload: any): Promise<void> {
        await this.channel.assertQueue(topic);
        this.channel.sendToQueue(topic,Buffer.from(JSON.stringify(payload)));
    }

    async subscribe(topic: string, handler: (payload: any) => void): Promise<void> {
        await this.channel.assertQueue(topic);
        this.channel.consume(topic,(message) => {
            if (message){
                const data = JSON.parse(message.content.toString());
                handler(data);
                this.channel.ack(message);
            }
        })
    }
}