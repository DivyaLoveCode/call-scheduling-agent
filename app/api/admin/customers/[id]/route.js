import prisma from '@lib/prisma';

export async function PUT(req, { params }) {
  const body = await req.json();
  const updated = await prisma.customer.update({
    where: { id: Number(params.id) },
    data: body,
  });
  return Response.json(updated);
}

export async function DELETE(_, { params }) {
  await prisma.customer.delete({ where: { id: Number(params.id) } });
  return new Response(null, { status: 204 });
}
