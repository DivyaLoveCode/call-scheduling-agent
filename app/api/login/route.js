/*app/api/login/route.js*/
import { prisma } from '@lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  const { username, password } = await request.json()

  if (!username || !password) {
    return Response.json({ message: 'Username and password are required' }, { status: 400 })
  }

  try {
    const user = await prisma.user.findUnique({
      where: { username }
    })

    if (!user) {
      return Response.json({ message: 'User not found' }, { status: 404 })
    }

    // ✅ COMPARE hashed password with entered password
    const isValid = await bcrypt.compare(password, user.password)

    if (!isValid) {
      return Response.json({ message: 'Invalid password' }, { status: 401 })
    }

    return Response.json({ message: 'Login successful!' }, { status: 200 })
  } catch (error) {
    console.error('Login error:', error)
    return Response.json({ message: 'Server error' }, { status: 500 })
  }
}
