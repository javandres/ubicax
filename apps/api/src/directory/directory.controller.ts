import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from "@nestjs/common";
import { Throttle } from "@nestjs/throttler";
import { DirectoryService } from "./directory.service";
import { GuideSearchDto } from "./dto/guide-search.dto";
import { GuideSearchService } from "./guide-search.service";

@Controller("directory")
export class DirectoryController {
  constructor(
    private readonly directory: DirectoryService,
    private readonly guideSearch: GuideSearchService,
  ) {}

  @Get("countries")
  async countries() {
    const items = await this.directory.listCountries();
    return { items };
  }

  @Get("countries/:countryCode/cities")
  async cities(@Param("countryCode") countryCode: string) {
    const items = await this.directory.listCitiesByCountry(countryCode);
    return { items };
  }

  @Get("cities/by-slug/:countryCode/:citySlug")
  async cityBySlug(
    @Param("countryCode") countryCode: string,
    @Param("citySlug") citySlug: string,
  ) {
    return this.directory.getCityBySlug(countryCode, citySlug);
  }

  @Get("cities/:cityId/guide-items")
  async guideItems(
    @Param("cityId", new ParseUUIDPipe({ version: "4" })) cityId: string,
    @Query("limit") limitRaw?: string,
    @Query("cursor") cursor?: string,
    @Query("type") type?: string,
    @Query("bbox") bbox?: string,
  ) {
    const limit = limitRaw ? Number(limitRaw) : 50;
    const { items, nextCursor } = await this.directory.listGuideItems(cityId, {
      limit: Number.isFinite(limit) ? limit : 50,
      cursor: cursor || undefined,
      type: type || undefined,
      bbox: bbox || undefined,
    });
    return { items, nextCursor };
  }

  @Post("cities/:cityId/guide-search")
  @Throttle({ default: { limit: 20, ttl: 60000 } })
  async guideSearchPost(
    @Param("cityId", new ParseUUIDPipe({ version: "4" })) cityId: string,
    @Body() body: GuideSearchDto,
  ) {
    return this.guideSearch.guideSearch(cityId, body);
  }
}
