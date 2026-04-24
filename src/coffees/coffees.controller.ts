import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Res } from '@nestjs/common';

@Controller('coffees')
export class CoffeesController {
    constructor() { }
    @Get()
    findAll(@Query() paginationQuery) {
        const { limit, offset } = paginationQuery;
        return `This action returns all coffees. Limit: ${limit}, offset: ${offset}`;
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return `This action returns a #${id} coffee`;
    }

    @Post()
    create(@Body() body) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return 
        return body;
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() body) {
        return `This action updates #${id} coffees`;
    }  
    @Delete(':id')
    remove(@Param('id') id: string) {
        return `This action removes #${id} coffees`;
    }
}
