import { NextRequest, NextResponse } from 'next/server';

import { axiosClient } from '@/services/axios-client';

export async function POST(req: NextRequest) {
  try {
    const { userId, filename } = await req.json();

    // Realiza la solicitud usando axios
    const response = await axiosClient(
      `/v1/attachments/${userId}/download/${filename}`,
      {
        responseType: 'arraybuffer', // Especifica el tipo de respuesta
      }
    );

    // Verifica si la solicitud fue exitosa
    if (response.status !== 200) {
      throw new Error('Failed to fetch the file from the backend');
    }

    const headers = new Headers({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `inline; filename="${filename}"`,
    });

    // Devuelve la respuesta usando NextResponse
    return new NextResponse(Buffer.from(response.data), { headers });
  } catch (error) {
    return NextResponse.json(
      {
        message: 'Error downloading the file',
      },
      { status: 500 }
    );
  }
}
