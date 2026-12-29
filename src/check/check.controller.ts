import { Body, Controller, Post } from '@nestjs/common';
import { CheckService } from './check.service.js';

@Controller('check')
export class CheckController {
  constructor(private readonly checkService: CheckService) {}

  @Post()
  check(@Body() body: { agentId: string; tool: string }) {
    return this.checkService.check(body.agentId, body.tool);
  }
}