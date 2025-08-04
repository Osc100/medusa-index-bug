import { Migration } from '@mikro-orm/migrations';

export class Migration20250804204541 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table if not exists "hydraulic_data" ("id" text not null, "height" real not null, "inner_diameter" real not null, "outer_diameter" real not null, "measurement_unit" text check ("measurement_unit" in ('mm', 'inch')) not null default 'inch', "created_at" timestamptz not null default now(), "updated_at" timestamptz not null default now(), "deleted_at" timestamptz null, constraint "hydraulic_data_pkey" primary key ("id"));`);
    this.addSql(`CREATE INDEX IF NOT EXISTS "IDX_hydraulic_data_deleted_at" ON "hydraulic_data" (deleted_at) WHERE deleted_at IS NULL;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop table if exists "hydraulic_data" cascade;`);
  }

}
