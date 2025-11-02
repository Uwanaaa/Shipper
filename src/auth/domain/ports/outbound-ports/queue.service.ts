

export interface QueueService{
    publish(topic:string, payload:any):Promise<void>
    subscribe(topic:string, handler: (payload:any) =>  void): void
}