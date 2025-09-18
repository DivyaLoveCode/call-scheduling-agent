import prisma from '@lib/prisma';

export async function GET() {
  const data = await prisma.customer.findMany({ orderBy: { createdAt: 'desc' } });
  return Response.json(data);
}

export async function POST(req) {
  const body = await req.json();
  const newCustomer = await prisma.customer.create({ data: body });
  return Response.json(newCustomer);
}
