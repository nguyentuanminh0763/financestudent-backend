import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { USER_ROLE, type UserRole } from 'src/common/enums/user-role.enum';
import { USER_STATUS, type UserStatus } from 'src/common/enums/user-status.enum';


@Entity('users')
@Index('idx_users_email_unique', ['email'], { unique: true })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  email: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255 })
  password_hash: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  full_name?: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone?: string | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  avatar_url?: string | null;

  @Column({
    type: 'varchar',
    length: 16,
    default: USER_ROLE.USER,   // 👈 dùng const
  })
  role: UserRole;              // 👈 dùng union type

  @Column({
    type: 'varchar',
    length: 16,
    default: USER_STATUS.ACTIVE, // 👈 dùng const
  })
  status: UserStatus;

  @Column({ type: 'boolean', default: false })
  email_verified: boolean;

  @Column({ type: 'varchar', length: 32, default: 'local' }) // local | google | facebook...
  provider: string;

  @Column({ type: 'timestamptz', nullable: true })
  last_login_at?: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updated_at: Date;

  @DeleteDateColumn({ type: 'timestamptz', nullable: true })
  deleted_at?: Date | null;
}
