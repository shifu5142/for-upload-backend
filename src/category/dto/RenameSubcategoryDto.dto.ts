import { IsString, IsNotEmpty } from "class-validator";
export class RenameSubcategoryDto {
  @IsString()
  @IsNotEmpty()
  subcategoryId!: string;

  @IsString()
  @IsNotEmpty()
  categoryId!: string;

  @IsString()
  @IsNotEmpty()
  name!: string;
}
