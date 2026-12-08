import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { AnnouncementsService } from './announcements.service';
import {
  AnnouncementResponseDto,
  CreateAnnouncementDto,
  UpdateAnnouncementDto,
} from './dto';
import { JwtGuard, RolesGuard } from '../auth/guard';
import { ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { GetUser, Roles } from '../auth/decorators';
import { type User } from '../../generated/prisma';
@ApiBearerAuth()
@UseGuards(JwtGuard, RolesGuard)
@Controller('announcements')
export class AnnouncementsController {
  constructor(private readonly announcementsService: AnnouncementsService) {}

  @ApiOperation({ summary: 'Add a new announcement' })
  @ApiResponse({ type: AnnouncementResponseDto, status: 201 })
  @Roles(['school_admin'])
  @Post()
  create(
    @Body() createAnnouncementDto: CreateAnnouncementDto,
    @GetUser() user: User,
  ) {
    return this.announcementsService.create(createAnnouncementDto, user);
  }

  @ApiOperation({
    summary: 'Find all announcement',
    description: 'Find all announcement where user is a target audience',
  })
  @ApiResponse({ type: [AnnouncementResponseDto], status: 200 })
  @Get()
  findAll(@GetUser() user: User) {
    return this.announcementsService.findAll(user);
  }

  findOne(@Param('id') id: string, @GetUser() user: User) {
    return this.announcementsService.findOne(id, user);
  }

  @Roles(['school_admin'])
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateAnnouncementDto: UpdateAnnouncementDto,
    @GetUser() user: User,
  ) {
    return this.announcementsService.update(id, updateAnnouncementDto, user);
  }

  @Roles(['school_admin'])
  @Delete(':id')
  remove(@Param('id') id: string, @GetUser() user: User) {
    return this.announcementsService.remove(id, user);
  }
}
