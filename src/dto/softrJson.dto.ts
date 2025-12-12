import { IsNotEmpty, IsNumber, IsString, IsObject } from 'class-validator';

export class SoftrJsonDto {
  @IsString()
  @IsNotEmpty()
  customer_seniority: string;

  @IsString()
  @IsNotEmpty()
  biz_dev: string;

  @IsString()
  @IsNotEmpty()
  company: string;

  @IsString()
  @IsNotEmpty()
  created_by: string;

  @IsString()
  @IsNotEmpty()
  profile_required: string;

  @IsString()
  @IsNotEmpty()
  desired_job: string;

  @IsNumber()
  @IsNotEmpty()
  budget_ht: number;

  @IsString()
  @IsNotEmpty()
  launch_date: string;

  @IsString()
  @IsNotEmpty()
  country: string[];

  @IsString()
  @IsNotEmpty()
  languages: string;

  @IsString()
  @IsNotEmpty()
  location: string;

  @IsString()
  @IsNotEmpty()
  type: string;

  @IsObject()
  @IsNotEmpty()
  content_a_story: object;

  @IsObject()
  @IsNotEmpty()
  content_a_feed: object;

  @IsObject()
  @IsNotEmpty()
  content_b_story: object;

  @IsObject()
  @IsNotEmpty()
  content_b_feed: object;

  @IsObject()
  @IsNotEmpty()
  content_c_story: object;

  @IsObject()
  @IsNotEmpty()
  content_c_feed: object;

  @IsString()
  @IsNotEmpty()
  regie_tagline: string;

  @IsString()
  @IsNotEmpty()
  infos_crea: string;

  @IsString()
  @IsNotEmpty()
  charter_respect: string;

  @IsString()
  @IsNotEmpty()
  wording_tone: string;

  @IsString()
  @IsNotEmpty()
  wording_you: string;

  @IsString()
  @IsNotEmpty()
  contract_wanted: string;

  @IsString()
  @IsNotEmpty()
  degree: string;

  @IsString()
  @IsNotEmpty()
  experiences: string;

  @IsString()
  @IsNotEmpty()
  welcome_text: string;

  @IsString()
  @IsNotEmpty()
  ats_notes: string;

  @IsString()
  @IsNotEmpty()
  comments: string;
}
