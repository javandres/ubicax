import { IsOptional, IsString, IsUUID, MaxLength, MinLength } from "class-validator";

export class GuideSearchDto {
  @IsOptional()
  @IsUUID()
  sessionId?: string;

  @IsString()
  @MinLength(1)
  @MaxLength(2000)
  message!: string;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  locale?: string;
}
