import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { createDb, type UbicaDb } from "./index";

export const DRIZZLE = Symbol("DRIZZLE");

@Global()
@Module({
  providers: [
    {
      provide: DRIZZLE,
      inject: [ConfigService],
      useFactory: (config: ConfigService): UbicaDb => {
        const url = config.getOrThrow<string>("DATABASE_URL");
        return createDb(url);
      },
    },
  ],
  exports: [DRIZZLE],
})
export class DbModule {}
