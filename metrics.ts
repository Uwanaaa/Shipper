import { collectDefaultMetrics, Registry } from "prom-client";
import { Controller,Get } from "@nestjs/common";

const register = new Registry();
collectDefaultMetrics({register});


@Controller('metrics')
export class MetricsController {
    @Get()
    async getMetrics() {
        return register.metrics();
    }
}