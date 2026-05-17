import { IsString, IsNotEmpty, IsIn, IsOptional, MinLength } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty({ message: 'กรุณากรอกชื่องาน' })
  @MinLength(2, { message: 'ชื่องานต้องมีอย่างน้อย 2 ตัวอักษร' })
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsIn(['low', 'medium', 'high'], { message: 'priority ต้องเป็น low | medium | high' })
  priority: 'low' | 'medium' | 'high';

  @IsIn(['todo', 'in_progress', 'done'], { message: 'status ต้องเป็น todo | in_progress | done' })
  @IsOptional()
  status?: 'todo' | 'in_progress' | 'done';
}
