"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const microservices_1 = require("@nestjs/microservices");
async function bootstrap() {
    const app = await core_1.NestFactory.createMicroservice(app_module_1.AppModule, {
        transport: microservices_1.Transport.RMQ,
        options: {
            urls: ['amqp://devuser:dev2025@20.173.48.229:5672/vhost'],
            queue: 'my_queue',
            queueOptions: { durable: true },
        },
    });
    await app.listen();
}
bootstrap();
//# sourceMappingURL=main.js.map