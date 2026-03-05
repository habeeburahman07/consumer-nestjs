import { Controller } from '@nestjs/common';
import { EventPattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor() {}

  @EventPattern('notification.email')
  handleEmailMessage(data: any) {
    console.log('Email Service Received:', data);
  }

  @EventPattern('notification.sms')
  handleSmsMessage(data: any) {
    console.log('SMS Service Received:', data);
  }

  @EventPattern('notification.whatsapp')
  handleWhatsappMessage(data: any) {
    console.log('WhatsApp Service Received:', data);
  }

  @EventPattern('notification.push')
  pushNotification(data: any) {
    console.log('Push Notification Received:', data);
  }
}
