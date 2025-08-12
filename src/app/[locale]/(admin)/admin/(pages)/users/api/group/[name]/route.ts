import { NextResponse } from 'next/server';

import { IServices } from '@/app/[locale]/(admin)/admin/(pages)/services/interfaces/services';
import { axiosClient } from '@/services/axios-client';

export async function GET(
  request: Request,
  { params: { name } }: { params: { name: string } }
) {
  try {
    const { data } = await axiosClient.get<IServices[]>(
      `/v1/services/by-group?groupName=${name}`
    );

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.error();
  }
}
